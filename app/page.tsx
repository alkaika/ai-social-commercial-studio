'use client';
import Link from 'next/link';
import { useState } from 'react';

function HomeInner() {
  const [infoTab, setInfoTab] = useState<'how' | 'workflow'>('workflow');

  return (
    <div className="meta-shell">
      <main className="meta-column px-5 pt-14 pb-16 space-y-10">
      <div className="text-center space-y-4">
        <p className="text-[16px] font-bold uppercase tracking-[0.08em] text-muted">SOCIAL MEDIA COMMERCIAL STUDIO</p>
        <h1 className="meta-greeting">Make a commercial <span>in under 10 minutes</span></h1>
        <p className="meta-sub max-w-xl mx-auto">No editing experience needed. No monthly subscription. Bring your own key — you pay the provider directly, only for what you generate.</p>
        <div className="meta-composer p-3 sm:p-4">
          <div className="flex flex-col sm:flex-row gap-2 justify-center items-stretch">
            <Link href="/studio" className="btn-primary flex-1 sm:flex-none sm:min-w-[220px]">Start my commercial</Link>
          </div>
          <p className="text-center text-base text-neutral-800 mt-3">Free studio · your key stays in this tab · export for every platform</p>
        </div>
      </div>
      <div className="flex gap-2 justify-center">
        <button className={`border-2 rounded-full px-4 py-2 ${infoTab === 'how' ? 'border-black bg-neutral-100 font-semibold' : 'border-neutral-200'}`} onClick={() => setInfoTab('how')}>HOW THE APP WORKS</button>
        <button className={`border-2 rounded-full px-4 py-2 ${infoTab === 'workflow' ? 'border-black bg-neutral-100 font-semibold' : 'border-neutral-200'}`} onClick={() => setInfoTab('workflow')}>WORKFLOW STEPS</button>
      </div>
      {infoTab === 'workflow' ? (
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="meta-tile">
          <p className="text-base font-semibold uppercase tracking-[0.08em] text-neutral-800 mb-1">01 · Key</p>
          <p className="font-semibold text-[17px] leading-snug">Connect your key</p>
          <p className="text-base text-neutral-800 mt-1 leading-relaxed">Checked once, optionally saved with biometrics. Encrypted on your device.</p>
        </div>
        <div className="meta-tile">
          <p className="text-base font-semibold uppercase tracking-[0.08em] text-neutral-800 mb-1">02 · Script writer</p>
          <p className="font-semibold text-[17px] leading-snug">Muse Ember 1.1 writes your script</p>
          <p className="text-base text-neutral-800 mt-1 leading-relaxed">Meta&apos;s fast, low-cost writing model. Standard mode only — your content is never used to train Meta models.</p>
        </div>
        <div className="meta-tile">
          <p className="text-base font-semibold uppercase tracking-[0.08em] text-neutral-800 mb-1">03 · Choose Platform & Settings</p>
          <p className="font-semibold text-[17px] leading-snug">Instagram, Facebook, TikTok, X, YouTube Shorts, YouTube Video</p>
          <p className="text-base text-neutral-800 mt-1 leading-relaxed">Select 10s, 20s, 30s, or 60s timeframe and vibe. We build in 10-second batches to prevent syncing issues when Meta.ai stitches them together — TikTok, Reels & Shorts use 10s or 20s.</p>
        </div>
        <div className="meta-tile">
          <p className="text-base font-semibold uppercase tracking-[0.08em] text-neutral-800 mb-1">04 · Add company details</p>
          <p className="font-semibold text-[17px] leading-snug">Add website</p>
          <p className="text-base text-neutral-800 mt-1 leading-relaxed">AI model analyzes the website, compiles screenshots, and drafts the script. User reviews, edits (if needed), and finalizes the script.</p>
        </div>
        <div className="meta-tile">
          <p className="text-base font-semibold uppercase tracking-[0.08em] text-neutral-800 mb-1">05 · Choose your preferences</p>
          <p className="font-semibold text-[17px] leading-snug">🧍 People + app (Meta.ai), 🎙 Voices + screenshots only (Meta.ai), 🎧 Voice MP3 (Meta.ai) + Ken Burns in app</p>
          <p className="text-base text-neutral-800 mt-1 leading-relaxed">AI model drafts your 10-second part prompts to use on Meta.ai. Meta.ai generates your 10-second video or voice files and stitches them together. Download completed commercial file.</p>
        </div>
        <div className="meta-tile">
          <p className="text-base font-semibold uppercase tracking-[0.08em] text-neutral-800 mb-1">06 · Stitch files if needed</p>
          <p className="font-semibold text-[17px] leading-snug">Use the Stitch feature as a fallback</p>
          <p className="text-base text-neutral-800 mt-1 leading-relaxed">Our Stitch feature is available if Meta.ai has issues stitching your files.</p>
        </div>
      </div>
      ) : (
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="meta-tile sm:col-span-2">
          <p className="text-center text-[15px] font-bold uppercase tracking-[0.08em] text-foreground mb-1">Why this app works in tandem with Meta.ai</p>
          <p className="text-base text-neutral-800 mt-1 leading-relaxed text-justify">Meta doesn't have a text-to-video or text-to-speech generation AI model to use directly with a Meta API key. However, Meta.ai can generate high-quality voice and video files, so we created an app to work in tandem with Meta.ai. The app generates the script, screenshots (you can use the app-generated images or your own images), and the prompts to paste into Meta.ai. A minor inconvenience is that you have to copy and paste your app-generated prompts and images directly into Meta.ai, and while Meta.ai can only generate 10-second video or voice files at a time, the good news is they can stitch them together afterwards to give you a complete, platform-ready commercial. Even with these minor inconveniences, creating a high-quality commercial with our app in tandem with Meta.ai takes about the same amount of time as generating a video with a subscription-based text-to-video generation platform. The biggest benefit is that it costs very little to use the app in tandem with Meta.ai to generate high-quality social media commercials.</p>
          <div className="mt-3 rounded-xl border border-[#F5C16C] bg-[#FFF3E0] p-4">
            <p className="text-base text-neutral-900 leading-relaxed text-justify"><span className="font-semibold">Why manual paste instead of an integration?</span> Meta&apos;s Terms of Service (§3, Your commitments to Facebook and our community) prohibit accessing or collecting data from Meta Products using automated means without Meta&apos;s prior permission, or accessing data you do not have permission to access. Meta&apos;s Platform Terms (§2.a, Our License to You) allow only expressly licensed uses of its APIs, SDKs, tools, and services — no unlicensed use, integration, modification, derivative works, or reverse engineering. Meta offers no public API or SDK for Meta.ai voice/video generation, so there is no authorized way to automate it. That&apos;s why this studio generates copy-paste prompts and screenshots, and you complete each 10-second generation yourself by hand at meta.ai. (<a className="underline" href="https://www.facebook.com/legal/terms" target="_blank" rel="noreferrer">Meta Terms §3</a> · <a className="underline" href="https://developers.facebook.com/terms/" target="_blank" rel="noreferrer">Meta Platform Terms §2.a</a>)</p>
          </div>
        </div>
      </div>
      )}
      <div className="card">
        <h2 className="font-semibold text-[18px] tracking-tight">Why do you need an API key?</h2>
        <p className="text-neutral-800 text-base mt-2 leading-relaxed">Your key grants access to Meta's AI model to power the app's core features. It is encrypted on your device, sent only with your own requests over HTTPS, and never stored on our server.</p>
      </div>
      </main>
    </div>
  );
}

export default function Home() {
  return <HomeInner />;
}
