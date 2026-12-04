import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { getTemplate } from '@shared/catalog';
import { bookPrice, formatMoney } from '@shared/pricing';
import { IconClose, IconSparkles, IconWarning } from '../components/Doodles';
import { useProjects } from '../store/projects';
import { toast } from '../store/toast';
import { fillEmptyFrames, hasCustomPages, orderedPhotos, pageChoices, planAutofill, type PhotoOrder } from './autofill';
import { innerPageCount } from './factory';
import './autofill.css';

type Mode = 'fill' | 'rebuild';

function Choice({ name, checked, onSelect, title, children }: { name: string; checked: boolean; onSelect: () => void; title: string; children: ReactNode }) {
  return (
    <label className={`af-choice ${checked ? 'is-on' : ''}`}>
      <input type="radio" name={name} checked={checked} onChange={onSelect} />
      <span><strong>{title}</strong><span>{children}</span></span>
    </label>
  );
}

const count = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

/** Shows what auto-fill will do, including any change in price, before anything changes. */
export function AutofillDialog({ initialMode, onClose, onDone }: { initialMode?: Mode; onClose: () => void; onDone?: () => void }) {
  const project = useProjects(s => s.project)!;
  const photos = useProjects(s => s.photos);
  const dialog = useRef<HTMLDialogElement>(null);
  const tpl = getTemplate(project.templateSlug) ?? getTemplate('blank')!;

  const photoCount = orderedPhotos(project, photos, 'upload').length;
  const customised = hasCustomPages(project);
  const choices = pageChoices(project, photoCount);
  const hasDates = project.photoIds.some(id => photos[id]?.takenAt !== undefined);

  const [mode, setMode] = useState<Mode>(initialMode ?? (customised ? 'fill' : 'rebuild'));
  const [roomy, setRoomy] = useState(!choices.fits);
  const [order, setOrder] = useState<PhotoOrder>(hasDates ? 'date' : 'upload');

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  const pageTotal = roomy && choices.roomy ? choices.roomy : choices.keep;
  const plan = useMemo(() => planAutofill(project, photos, tpl, { pages: pageTotal, order }), [project, photos, tpl, pageTotal, order]);
  const fill = useMemo(() => fillEmptyFrames(project, photos, order), [project, photos, order]);

  const priceNow = bookPrice(project.options, innerPageCount(project)).unit;
  const extraCost = (pages: number) => bookPrice(project.options, pages).unit - priceNow;
  const costLabel = (pages: number) => (extraCost(pages) > 0 ? `+${formatMoney(extraCost(pages))} per copy` : 'no extra cost');
  const nothingToDo = mode === 'fill' ? fill.placed === 0 : plan.placed === 0;

  const apply = () => {
    const { pages, placed } = mode === 'fill' ? fill : plan;
    const { edit, select, selectPage } = useProjects.getState();
    edit(d => { d.pages = pages as typeof d.pages; });
    const firstInner = pages.find(p => p.kind === 'inner');
    if (mode === 'rebuild' && firstInner) selectPage(firstInner.id);
    else select(null);
    toast(`Placed ${count(placed, 'photo')} ✦`, 'info', { label: 'Undo', run: () => useProjects.getState().undo() });
    onClose();
    onDone?.();
  };

  return (
    <dialog ref={dialog} className="af sketch" aria-labelledby="af-title" onClose={onClose} onKeyDown={e => e.stopPropagation()}>
      <header className="af__head">
        <h2 id="af-title">Auto-fill my diary</h2>
        <button type="button" className="icon-btn" aria-label="Close" onClick={onClose}><IconClose width={20} /></button>
      </header>

      {(customised || initialMode === 'fill') && (
        <fieldset className="af__group">
          <legend>Your pages</legend>
          <Choice name="af-mode" checked={mode === 'fill'} onSelect={() => setMode('fill')} title="Keep my pages">Only fill empty frames on pages 2 to the end with unused photos.</Choice>
          <Choice name="af-mode" checked={mode === 'rebuild'} onSelect={() => setMode('rebuild')} title="Rearrange everything">Lays out pages 2 to the end again, replacing their photos, text and stickers. The cover, page 1 and the back cover stay exactly as they are.</Choice>
        </fieldset>
      )}

      {mode === 'rebuild' && choices.roomy && (
        <fieldset className="af__group">
          <legend>Pages</legend>
          <Choice name="af-pages" checked={!roomy} onSelect={() => setRoomy(false)} title={`${choices.keep} pages`}>{costLabel(choices.keep)}{choices.fits ? '' : ' · not enough room for every photo'}</Choice>
          <Choice name="af-pages" checked={roomy} onSelect={() => setRoomy(true)} title={`${choices.roomy} pages`}>{costLabel(choices.roomy)} · fewer photos per page</Choice>
        </fieldset>
      )}

      {hasDates && (
        <fieldset className="af__group">
          <legend>Photo order</legend>
          <Choice name="af-order" checked={order === 'date'} onSelect={() => setOrder('date')} title="Date taken">Roughly follows your trip from start to finish.</Choice>
          <Choice name="af-order" checked={order === 'upload'} onSelect={() => setOrder('upload')} title="Upload order">Roughly follows the order you added them.</Choice>
        </fieldset>
      )}

      <div className="af__summary" aria-live="polite">
        {mode === 'fill' ? (
          <p>{fill.placed ? <><strong>{count(fill.placed, 'photo')}</strong> will go into empty frames.</> : 'There are no unused photos or empty frames to fill.'}</p>
        ) : (
          <>
            <p><strong>{count(plan.placed, 'photo')}</strong> across pages 2–{pageTotal} · {costLabel(pageTotal)}</p>
            <p className="af__note">Full-page photos, plus Hero + 2, Three strips, Polaroid trio and Duo tall pages over a soft blur of your photo.</p>
            {plan.emptyPages === 0 && plan.placed < (pageTotal - 1) * 2 && (
              <p className="af__note">With {count(plan.placed, 'photo')} for {pageTotal - 1} pages, most pages will be full-page photos. Add about {count((pageTotal - 1) * 2 - plan.placed, 'more photo')} for more collage pages.</p>
            )}
            {plan.emptyPages > 0 && <p className="af__warn"><IconWarning width={18} /> <span>{count(plan.emptyPages, 'page')} will have an empty photo frame. Add {count(plan.emptyPages, 'more photo')} to fill every page.</span></p>}
            {plan.leftOver > 0 && <p className="af__warn"><IconWarning width={18} /> <span>{count(plan.leftOver, 'photo')} won’t fit. They’ll stay in your photo list.</span></p>}
          </>
        )}
      </div>

      <div className="af__actions">
        <button type="button" className="btn btn--white" onClick={onClose}>Cancel</button>
        <button type="button" className="btn" onClick={apply} disabled={nothingToDo}><IconSparkles width={20} /> {mode === 'fill' ? 'Fill empty frames' : 'Arrange my photos'}</button>
      </div>
    </dialog>
  );
}
