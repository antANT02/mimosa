'use client';
import { useEditorStore } from '@/store/useEditorStore';
import { MIMOSA_PRESETS } from '@/data/presets';

export default function EditorPage() {
  const { projectName, activePresetId, applyPreset, aspect, setAspect } = useEditorStore();
  return (
    <main className='h-screen flex flex-col bg-[#070708] text-neutral-100'>
      <header className='h-10 px-4 border-b border-neutral-800 flex items-center justify-between bg-[#141417]'>
        <span className='font-bold text-xs tracking-wide'>{projectName}</span>
        <div className='flex gap-2'>
          {(['16:9', '2.39:1', '4:3'] as const).map((r) => (
            <button key={r} onClick={() => setAspect(r)} className={`px-2 py-0.5 text-[10px] font-mono rounded ${aspect===r?'bg-[#FF7A1A] text-black font-bold':'bg-neutral-800'}`}>{r}</button>
          ))}
        </div>
      </header>
      <div className='flex-1 grid grid-cols-[260px_1fr] min-h-0'>
        <aside className='border-r border-neutral-800 p-3 overflow-y-auto space-y-1 bg-[#141417]'>
          {MIMOSA_PRESETS.map((p) => (
            <button key={p.id} onClick={() => applyPreset(p.id)} className={`w-full text-left px-2.5 py-2 rounded text-xs ${activePresetId===p.id?'bg-[#FF7A1A]/20 border border-[#FF7A1A]':'hover:bg-neutral-800'}`}>{p.name}</button>
          ))}
        </aside>
        <section className='flex items-center justify-center p-6'>
          <div className='text-xs font-mono text-neutral-400'>Monitor pronto para plugar o shader src/engine/shaders/mimosa.frag.glsl</div>
        </section>
      </div>
    </main>
  );
}
