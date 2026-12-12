'use client';
import { WRITER_MODELS, WRITER_FACT_ROWS, estimateScriptCost, fmtUSD, type WriterModelId } from '@/config/pricing';
import { useProject } from '@/stores/projectStore';
import { usePrefs } from '@/stores/preferences';
import { useKeyStore } from '@/stores/keyStore';

export default function ModelPicker({ onDone, onBack }: { onDone: () => void; onBack?: () => void }) {
  const { sparkModel, durationSec, set } = useProject();
  const { setLastWriter } = usePrefs();
  const { modelStatus } = useKeyStore();

  const pick = (m: WriterModelId) => { set({ sparkModel: m }); setLastWriter(m); };

  const handlePick = (m: WriterModelId) => pick(m);

  return (
    <div className="card space-y-4">
      <p className="meta-eyebrow">Writer</p>
      <h2 className="font-semibold tracking-tight text-[22px] leading-tight">Script writer: Muse Ember 1.1</h2>
      <p className="text-base text-neutral-800">Muse Ember 1.1 writes your script. It is Meta&apos;s fast, low-cost writing model — your key pays the provider directly, only for what you generate.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border border-line rounded-2xl overflow-hidden bg-white">
          <thead>
            <tr className="bg-[#f2f1ed] text-left">
              <th className="p-3 font-semibold">Feature</th>
              <th className="p-3 font-semibold">Muse Ember 1.1</th>
            </tr>
          </thead>
          <tbody>
            {WRITER_FACT_ROWS.map((r) => (
              <tr key={r.feature} className="border-t">
                <td className="p-3 font-medium">{r.feature}</td>
                <td className="p-3">{r.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[15px] bg-[#f2f1ed] border border-line rounded-2xl p-4">
        Example: a typical {durationSec}-second script costs about {fmtUSD(estimateScriptCost('ember', durationSec))} in tokens — a rough estimate (the model&apos;s private reasoning tokens are billed too). Your key is charged by the provider directly.
      </p>
      <div className="grid gap-3">
        {(Object.keys(WRITER_MODELS) as WriterModelId[]).map((id) => {
          const failed = modelStatus[id] === 'fail';
          const selected = sparkModel === id;
          return (
            <button key={id} disabled={failed} onClick={() => handlePick(id)} aria-disabled={failed}
              className={`text-left border-2 rounded-2xl p-4 ${selected ? 'border-black bg-neutral-50' : 'border-neutral-200 bg-white'} ${failed ? 'opacity-50' : 'hover:border-black'}`}>
              <div className="flex items-center gap-2 font-semibold">
                <span aria-hidden>{selected ? '(•)' : '( )'}</span> {WRITER_MODELS[id].label}
                <span className="badge ml-1">Default writer</span>
              </div>
              {failed && <p className="text-xs mt-2">Your key doesn&apos;t include this writer — re-check your key on the Key step for details.</p>}
            </button>
          );
        })}
      </div>
      <div className={`flex items-center ${onBack ? 'justify-between' : 'justify-end'}`}>{onBack && <button className="btn-secondary" onClick={onBack}>← Back</button>}<button className="btn-primary" onClick={onDone}>Continue →</button></div>
    </div>
  );
}
