'use client';
import { Suspense } from 'react';
import { useProject, type Step } from '@/stores/projectStore';
import KeySetup from '@/components/simple/KeySetup';
import ModelPicker from '@/components/simple/ModelPicker';
import SourceHub from '@/components/source/SourceHub';
import ConfigureStep from '@/components/simple/ConfigureStep';
import Storyboard from '@/components/simple/Storyboard';
import ExportStep from '@/components/simple/ExportStep';
import PersistGate from '@/components/project/PersistGate';
import ProjectBar from '@/components/project/ProjectBar';

function StudioInner() {
  const { step, set } = useProject();

  const go = (s: Step) => set({ step: s });

  // Flow: Key → Writer → Setup → Business → Story → Review → Export.
  // ('brand' renders the same SourceHub as 'sources'; kept as an alias.)
  const PREV: Partial<Record<Step, Step>> = {
    writer: 'key',
    configure: 'writer',
    sources: 'configure',
    brand: 'sources',
    script: 'sources',
    review: 'script',
    export: 'script',
  };

  const goBack = () => {
    const prev = PREV[step];
    if (prev) go(prev);
  };

  return (
    <div className="meta-shell">
      <main className="meta-column px-5 pt-8 pb-16 space-y-6">
      <ProjectBar />
      {step === 'key' && <KeySetup onDone={() => go('writer')} onBack={() => { try { window.location.href = '/'; } catch { /* stay */ } }} />}
      {step === 'writer' && <ModelPicker onDone={() => go('configure')} onBack={() => { try { window.location.href = '/'; } catch { set({ step: 'key' }); } }} />}
      {step === 'configure' && <ConfigureStep onDone={() => go('sources')} onBack={goBack} />}
      {step === 'sources' && <SourceHub onDone={() => go('script')} onBack={goBack} />}
      {step === 'brand' && <SourceHub onDone={() => go('script')} onBack={goBack} />}
      {step === 'script' && <Storyboard onDone={() => go('export')} onBack={goBack} />}
      {step === 'review' && <Storyboard onDone={() => go('export')} onBack={goBack} />}
      {step === 'export' && <ExportStep onBack={goBack} />}
      <p className="text-center text-base text-neutral-800">Your key stays in this tab · Free studio — you pay the provider directly</p>
      </main>
    </div>
  );
}

export default function StudioPage() {
  return (
    <Suspense fallback={<main className="p-8 text-center">Loading studio…</main>}>
      <PersistGate />
      <StudioInner />
    </Suspense>
  );
}
