---
author: Martin Bustos
title: Audio
showTitle: false
date: 7
description: Audio effects to make your games sound as good as they look!
tags: ["unity", "store", "audio", "sound", "sfx", "effects", "dsp", "reverb", "delay", "compressor", "eq", "filter", "distortion", "voice", "clicks", "ui", "button", "keyboard", "gamepad", "haptics"]
metadata: none
showImage: true
thumbnail:
  url: img/audio.jpg
fx: wave
badges: ["new", "bundle"]
store: ""
demo: ""
---

Audio is half of the experience of a game. Players rarely notice good sound, but they always feel it: a punchy hit makes combat satisfying, a well-placed reverb tells you how big a cave is before you see its walls, a muffled radio voice builds tension, and a responsive interface feels polished in every click. Sound guides attention, gives feedback and creates atmosphere, and when it is missing or flat, even the best visuals feel empty.

'**Audio**' is a growing collection of **audio tools** for Unity built to give your games that missing layer. Each asset solves a real need of game audio, ready to use from the inspector or from your scripts, light enough for real-time and designed to make your game sound as good as it looks.

It consists of the following assets:

* [🎛️ Effects](#effects), 73 real-time audio effects for AudioSources and the AudioListener, with 347 presets.
* [🖱️ Real Clicks](#real-clicks), 84 multi-sampled click sounds of keyboards, mice, gamepads, toggles and more.
* _and more to come..._

## Requirements

All '**Audio**' assets are developed for **Unity 6** (version **6000.3** or higher). They work with any render pipeline.

If you don’t know how to install Unity 6, follow this [official tutorial](https://docs.unity3d.com/6000.0/Documentation/Manual/GettingStartedInstallingHub.html).

#
---
## 🎛️ Effects {#effects}
{{< asset-header youtube="X_mpNxn11KY" store="https://assetstore.unity.com/packages/audio/sound-fx/audio-effects-438944" warn="assets used in video and demo are not included">}}

'**Audio: Effects**' is a library of **73 real-time audio effects** for Unity. Every effect is a component: add it to the GameObject of an **AudioSource** to process that sound only, or to the **AudioListener** to process the whole mix.

* **11 families.** Dynamics, EQ and filters, distortion and saturation, lo-fi and voice comms, modulation, delays, algorithmic and convolution reverbs, pitch and spectral, stereo, utilities and creative effects.
* **Burst-compiled.** The DSP runs on the audio thread with **no allocations** and **no locks**.
* **Click-free automation.** Every parameter is smoothed, so you can move anything from your scripts while the sound is playing.
* **347 presets** named by use case (*Telephone*, *Walkie-talkie*, *Cave*, *Master -1 dBTP*...), a preset browser, and save your own.
* **Effect Chain.** Optional ordered list of effects processed in one audio callback.
* **Bake.** Render a clip through its effects to a WAV, with the reverb tail, and it costs nothing at run time.
* **Demos** with spectrum, oscilloscope, level meters and vectorscope.

#### Requisites

To ensure optimal performance and compatibility, your project must meet the following requirements:

* **Unity:** 6000.3 or higher.
* **Burst** 1.8.23+, **Mathematics** 1.3.2+ and **Collections** 2.6.2+. They are installed with most render pipelines; if not, add them from the Package Manager.
* **Platforms:** all platforms supported by Burst. **WebGL is not supported**, because the effects are compiled with Burst and it is not available on WebGL.

#### Installation Guide

1. Import **Audio: Effects**.
2. Select a GameObject with an `AudioSource` (or the camera with the `AudioListener`).
3. Add an effect from **Add Component → Fronkon Games → Audio → Effects → _category_ → _effect_**.
4. Press Play and move the values in the inspector.

Effects process in **component order** (top to bottom), after the AudioSource. Drag the components to reorder them, or use an [Effect Chain](#effect-chain).

{{< alert color="info" >}}
In the Editor, the first Play after a script reload can be silent for a moment while Burst compiles. Builds are compiled ahead of time.
{{< /alert >}}

#### Presets

The inspector of every effect starts with a **Preset** row:

{{< table >}}
| | |
|---|---|
| **Choose...** | Lists the presets of that effect found in the project (at least 3 per effect, named by use case). Applying one can be undone. |
| **Save** | Stores the current values as a new preset asset. |
| **Browse** | Opens the **Preset Browser** (**Window → Fronkon Games → Audio Effects → Preset Browser**): search all presets and apply them to the selected GameObject. It adds the effect if it is missing. |
{{< /table >}}

A preset is a patch of the serialized fields of the component. It holds no logic, never changes object references (for example the impulse response of the convolution reverb), and its values are clamped to the parameter ranges.

From your scripts:

```csharp
using FronkonGames.Audio.Effects;

[SerializeField] private EffectPreset walkieTalkie;

void Start() => GetComponent<VoiceComms>().ApplyPreset(walkieTalkie);
```

`EffectPresetLibrary` (_Presets/PresetLibrary.asset_) lists the whole library: `library.Find(typeof(Limiter), "Master -1 dBTP")`.

#### Scripting

Every parameter is a property with the inspector name, clamped to its range, and safe to set at any time from the main thread:

```csharp
using FronkonGames.Audio.Effects;

Compressor compressor = gameObject.AddComponent<Compressor>();
compressor.Threshold = -20.0f;
compressor.Ratio = 3.0f;
compressor.Mix = 0.8f;          // Effects with a dry path.
compressor.Bypass = true;       // Smooth bypass (crossfade).
compressor.ResetState();        // Clears tails and envelopes.
```

Triggered effects (`Glitch.Trigger`, `BeatRepeat.Trigger`, `TapeStop.Stop`, `ReverseBuffer.Active`, `SpectralFreeze.Freeze`) are switched the same way, for example from gameplay events.

#### Effect Chain {#effect-chain}

**Add Component → Fronkon Games → Audio → Effects → Effect Chain** processes a list of effects in one audio callback, in the order of the list. Drag to reorder, also at run time with `Add`, `Insert`, `Move` and `Remove`. **Collect from GameObject** fills the list with the effects of the GameObject. The effects keep their components, inspectors and presets.

{{< image src="effects/EffectChain.png" wrapper="col-6 mx-auto">}}

#### Bake

**Window → Fronkon Games → Audio Effects → Bake Clip** renders an AudioClip through the effects of a GameObject (or its Effect Chain) with their current values and saves a **24-bit WAV**, with an optional tail for reverbs. Baked sounds cost no CPU at run time.

From your scripts, `OfflineBake.Render(clip, effects, tailSeconds)` returns a new AudioClip.

#### Demos

Open the scenes in _Demos/_ and press Play. Each scene shows the source (recorded CC0 clips, or generated material marked _synth_), the effects in processing order with their presets, the parameters of the selected effect, trigger pads, and live graphics of the output.

{{< table >}}
| Scene | Content |
|---|---|
| **VoiceComms** | Synthetic voice through gate, compressor and radio comms; robot, monster and vocoder voices. |
| **MasterChain** | EQ, multiband, compressor, widener, limiter and output guard in an Effect Chain. |
| **RetroLoFi** | Cassette, tape saturation, bitcrusher, wow and flutter. |
| **Space** | Delays, shimmer, FDN, plate and reverse reverbs on short hits. |
| **Creative** | Glitch, beat repeat, tape stop, rewind, trance gate, sample & hold. |
| **Reverb**, **Modulation**, **Distortion**, **Spectral**, **Chain**, **Gain** | One scene per effect family. |
{{< /table >}}

{{< alert color="info" >}}
The demos use TextMeshPro: if Unity asks for the _TMP Essential Resources_, import them. In the Editor the audio pauses while Unity is not the focused window (enable _Run In Background_ in the Player settings to keep hearing it).
{{< /alert >}}

#### Effect reference

Every effect also has **Bypass** (smooth). Effects with **Mix** (dry / wet) also have **Output** (dB, -24 to +24). Every value can be set from your scripts through the property of the same name (for example `compressor.Threshold = -20.0f`), and it is clamped to its range.

{{< table >}}
| Category | Effects |
|---|---|
| [Creative](#creative) | Beat Repeat, Glitch, Reverse Buffer, Sample & Hold Filter, Tape Stop, Trance Gate |
| [Delay](#delay) | Multi-tap Delay, Reverse Delay, Stereo Delay, Tape Delay |
| [Distortion](#distortion) | Bass Enhancer, Bitcrusher, Harmonic Exciter, Overdrive, Tape Saturation, Tube Saturation, Wavefolder, Waveshaper |
| [Dynamics](#dynamics) | Compressor, De-esser, Gate, Leveler, Limiter, Multiband Compressor, Soft Clipper, Transient Shaper |
| [Filters](#filters) | Comb Filter, Dynamic EQ, Formant Filter, Graphic EQ, Parametric EQ, Resonant Filter, Tilt EQ |
| [Lo-Fi](#lo-fi) | Lo-Fi, Voice Comms |
| [Modulation](#modulation) | Auto-Pan, Auto-Wah, Chorus, Flanger, Frequency Shifter, Phaser, Ring Modulator, Rotary, Tremolo, Vibrato, Wow & Flutter |
| [Reverb](#reverb) | Convolution Reverb, FDN Reverb, Gated Reverb, Plate Reverb, Reverse Reverb, Shimmer Reverb, Spring Reverb |
| [Spectral](#spectral) | Codec Artefacts, Harmonizer, Octaver, Pitch Shifter, Robotizer, Spectral Freeze, Vocoder |
| [Stereo](#stereo) | Balance, Bass Mono, Channel Matrix, Crossfeed, Haas, Mid/Side, Stereo Widener |
| [Utilities](#utilities) | Channel Tools, DC Blocker, Dehum, Dither, Gain, Output Guard |
{{< /table >}}

#### Creative {#creative}

##### Beat Repeat

Loops the last division while triggered. Component `BeatRepeat`, in **Add Component > Fronkon Games > Audio > Effects > Creative > Beat Repeat**. Has **Mix** and **Output**.

{{< image src="effects/BeatRepeat.png" wrapper="col-6 mx-auto">}}

When triggered, the last division is captured and looped; each repeat can be gated, pitched (resampled read, cumulative) and faded. Switching in and out crossfades with the live input.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Division** | 20 – 1000 ms | 250 ms | Repeat length. |
| **Gate** | 0.05 – 1 | 1 | Gate. |
| **Pitch per repeat** | -12 – 12 st | 0 st | Pitch per repeat. |
| **Decay per repeat** | -24 – 0 dB | 0 dB | Level per repeat. |
| **Trigger** | on / off | off | Repeats while on. |
{{< /table >}}

Presets: *Eighth stutter*, *Fading echo*, *Quarter repeat*, *Riser*, *Sixteenth roll*.

🎮 **In games:** stutter the music when the player lands a combo finisher or enters a slow-motion kill cam.

##### Glitch

Random or triggered stutters of short slices. Component `Glitch`, in **Add Component > Fronkon Games > Audio > Effects > Creative > Glitch**. Has **Mix** and **Output**.

{{< image src="effects/Glitch.png" wrapper="col-6 mx-auto">}}

Time is cut into slices; at a slice boundary, randomly (or while triggered) the slice that just played is captured and repeated, with short raised-cosine edges and a smoothed switch from and back to the live input (no clicks). Deterministic for a given seed. Zero latency.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Slice** | 10 – 1000 ms | 125 ms | Slice length. |
| **Repeats** | 1 – 16 | 4 | Repeats. |
| **Probability** | 0 – 1 | 0.3 | Probability. |
| **Trigger** | on / off | off | Stutter continuously while on. |
| **Seed** | 0 – 1048576 | 1 | Random seed. |
{{< /table >}}

Presets: *Buzz*, *Chaos*, *Long repeats*, *Manual stutter*, *Occasional stutter*.

🎮 **In games:** a corrupted AI companion, a hacked terminal or a cyberpunk HUD that breaks down when the player takes damage.

##### Reverse Buffer

Plays the last moments backwards while active. Component `ReverseBuffer`, in **Add Component > Fronkon Games > Audio > Effects > Creative > Reverse Buffer**. Has **Mix** and **Output**.

{{< image src="effects/ReverseBuffer.png" wrapper="col-6 mx-auto">}}

When activated, the last region is copied and played backwards in a loop, with a crossfaded joint (the end of one pass fades into the start of the next) and a smoothed switch from and back to the live input. The "rewind" sound of games and DJ effects.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Active** | on / off | off | Active. |
| **Length** | 50 – 2000 ms | 500 ms | Length. |
| **Crossfade** | 0.01 – 0.5 | 0.1 | Loop crossfade. |
{{< /table >}}

Presets: *Reverse stutter*, *Rewind long*, *Rewind short*.

🎮 **In games:** the rewind sound of a time-rewind mechanic, like undoing the last seconds after a death.

##### Sample & Hold Filter

Random stepped filter sweeps. Component `SampleHoldFilter`, in **Add Component > Fronkon Games > Audio > Effects > Creative > Sample Hold Filter**. Has **Mix** and **Output**.

{{< image src="effects/SampleHoldFilter.png" wrapper="col-6 mx-auto">}}

A seeded random value is held at a rate and drives (with glide) the cutoff of a TPT state-variable filter, coefficients per sample (stable under modulation).

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Rate** | 0.1 – 30 Hz | 4 Hz | Rate. |
| **Min cutoff** | 40 – 10000 Hz | 200 Hz | Lowest cutoff. |
| **Max cutoff** | 100 – 18000 Hz | 4000 Hz | Highest cutoff. |
| **Resonance** | 0 – 0.95 | 0.6 | Resonance. |
| **Glide** | 0.1 – 500 ms | 5 ms | Glide. |
| **Mode** | LowPass, BandPass, HighPass, Notch, Peak | LowPass | Filter response. |
| **Seed** | 0 – 1048576 | 1 | Random seed. |
{{< /table >}}

Presets: *Bubbles*, *Classic*, *Slow drift*, *Smooth random*.

🎮 **In games:** a sci-fi computer or robot idle chatter, or a menu music variation in a retro-futuristic game.

##### Tape Stop

Slows the tape down to a halt and back. Component `TapeStop`, in **Add Component > Fronkon Games > Audio > Effects > Creative > Tape Stop**. Has **Mix** and **Output**.

{{< image src="effects/TapeStop.png" wrapper="col-6 mx-auto">}}

A read head on the recording whose speed ramps to zero (pitch and speed fall together) and back up. When the head is back to full speed it crossfades to the live input, so no delay is left behind.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Stop** | on / off | off | Stop the tape. |
| **Stop time** | 50 – 3000 ms | 800 ms | Time to stop. |
| **Start time** | 50 – 3000 ms | 400 ms | Time to start. |
| **Curve** | 0 – 1 | 0.5 | Curve. |
{{< /table >}}

Presets: *DJ brake*, *Power down*, *Quick stop*, *Slow spin-down*.

🎮 **In games:** the music winding down when the game is paused, the power goes out or the player dies.

##### Trance Gate

Rhythmic gating from a 16-step pattern. Component `TranceGate`, in **Add Component > Fronkon Games > Audio > Effects > Creative > Trance Gate**. Has **Mix** and **Output**.

{{< image src="effects/TranceGate.png" wrapper="col-6 mx-auto">}}

A 16-step pattern sequencer driving a smoothed gain.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Tempo** | 30 – 300 BPM | 128 BPM | Tempo in BPM. |
| **Division** | Quarter, Eighth, Sixteenth, ThirtySecond | Sixteenth | Step division. |
| **Pattern** | 0 – 65535 | 30133 | Pattern, bit i = step i open. |
| **Steps** | 1 – 16 | 16 | Steps. |
| **Smoothing** | 0.5 – 50 ms | 4 ms | Edge smoothing. |
| **Depth** | 0 – 1 | 1 | Depth. |
{{< /table >}}

Presets: *Classic trance*, *Half time*, *Offbeat*, *Pump*, *Soft pulse*, *Straight sixteenths*.

🎮 **In games:** rhythmic pulses on an ambience during a hacking minigame, or a club scene heard through the dance floor.

#### Delay {#delay}

##### Multi-tap Delay

Up to 8 echoes with time, level and pan. Component `MultiTapDelay`, in **Add Component > Fronkon Games > Audio > Effects > Delay > Multi-tap Delay**. Has **Mix** and **Output**.

{{< image src="effects/MultiTapDelay.png" wrapper="col-6 mx-auto">}}

One mono delay line read by up to 8 taps, each with time, level and pan. The longest enabled tap feeds back. Tap times glide, levels and pans are smoothed.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Feedback** | 0 – 0.95 | 0.2 | Feedback of the longest tap. |
| **Taps** | list | 8 items | Taps. |
{{< /table >}}

Presets: *Dotted cluster*, *Ping-pong eighths*, *Rhythmic quarters*, *Slapback trio*.

🎮 **In games:** the bouncing echoes of a shout in a canyon or between the walls of a narrow alley.

##### Reverse Delay

Echoes played backwards. Component `ReverseDelay`, in **Add Component > Fronkon Games > Audio > Effects > Delay > Reverse Delay**. Has **Mix** and **Output**.

{{< image src="effects/ReverseDelay.png" wrapper="col-6 mx-auto">}}

Two read heads, half a chunk apart, play the recent audio backwards; each head is windowed with sin², so the two windows always add up to one (no clicks at the chunk joints). Channels 0/1.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Time** | 50 – 1000 ms | 400 ms | Chunk length. |
| **Feedback** | 0 – 0.9 | 0.3 | Feedback. |
{{< /table >}}

Presets: *Dreamy*, *Long swell*, *Short reverse*, *Single reverse*.

🎮 **In games:** dreamlike flashbacks, ghost voices or a magic portal that sucks the sound in.

##### Stereo Delay

Stereo and ping-pong echoes with filtered feedback. Component `StereoDelay`, in **Add Component > Fronkon Games > Audio > Effects > Delay > Stereo Delay**. Has **Mix** and **Output**.

{{< image src="effects/StereoDelay.png" wrapper="col-6 mx-auto">}}

Two fractional delay lines with feedback, cross-feed, filters and a soft limiter in the loop (stable at any feedback). Time changes crossfade between read positions. Channels 0/1.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Left time** | 1 – 2000 ms | 375 ms | Left time. |
| **Right time** | 1 – 2000 ms | 500 ms | Right time. |
| **Feedback** | 0 – 0.98 | 0.4 | Feedback. |
| **Cross-feed** | 0 – 1 | 0 | Cross-feed. |
| **Ping-pong** | on / off | off | Ping-pong. |
| **Low cut** | 20 – 2000 Hz | 100 Hz | Low cut. |
| **High cut** | 1000 – 20000 Hz | 6000 Hz | High cut. |
{{< /table >}}

Presets: *Ambient*, *Dotted eighth*, *Dub echo*, *Ping-pong eighth*, *Slapback*, *Wide doubler*.

🎮 **In games:** echoes of gunshots in a mountain valley, or a wide ping-pong effect on a magic spell.

##### Tape Delay

Warm saturated echoes with wow and flutter. Component `TapeDelay`, in **Add Component > Fronkon Games > Audio > Effects > Delay > Tape Delay**. Has **Mix** and **Output**.

{{< image src="effects/TapeDelay.png" wrapper="col-6 mx-auto">}}

Echo with a moving tape head: time changes glide (pitch bend like a real machine), wow and flutter modulate the head, and every repeat goes through saturation, a low cut and a darkening tone filter.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Time** | 20 – 2000 ms | 350 ms | Time. |
| **Feedback** | 0 – 1.1 | 0.5 | Feedback. |
| **Wow** | 0 – 1 | 0.2 | Wow. |
| **Flutter** | 0 – 1 | 0.2 | Flutter. |
| **Saturation** | 0 – 24 dB | 6 dB | Saturation. |
| **Tone** | 1000 – 12000 Hz | 4000 Hz | Tone. |
| **Low cut** | 20 – 1000 Hz | 120 Hz | Low cut. |
{{< /table >}}

Presets: *Dub runaway*, *Slapback tape*, *Space echo*, *Worn tape*.

🎮 **In games:** a found answering machine or old tape recording in a horror game, with warm, wobbly repeats.

#### Distortion {#distortion}

##### Bass Enhancer

Psychoacoustic bass harmonics for small speakers. Component `BassEnhancer`, in **Add Component > Fronkon Games > Audio > Effects > Distortion > Bass Enhancer**. Has **Mix** and **Output**.

{{< image src="effects/BassEnhancer.png" wrapper="col-6 mx-auto">}}

Psychoacoustic bass: harmonics of the low band (rectifier / tanh blend) are band-passed between the cutoff and 4x the cutoff and added, so small speakers suggest the missing fundamental. Zero latency.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Frequency** | 40 – 250 Hz | 100 Hz | Bass band cutoff. |
| **Amount** | 0 – 1 | 0.5 | Amount. |
| **Even harmonics** | 0 – 1 | 0.5 | Even / odd balance. |
| **Drive** | 0 – 30 dB | 12 dB | Generator drive. |
{{< /table >}}

Presets: *Small speakers*, *Sub boom*, *Subtle*, *Warm low end*.

🎮 **In games:** keeping the punch of explosions and engines on phone or laptop speakers that can not play deep bass.

##### Bitcrusher

Bit depth and sample-rate reduction. Component `Bitcrusher`, in **Add Component > Fronkon Games > Audio > Effects > Distortion > Bitcrusher**. Has **Mix** and **Output**.

{{< image src="effects/Bitcrusher.png" wrapper="col-6 mx-auto">}}

Optional anti-alias low-pass (2 TPT SVF, 24 dB/oct at 0.45 x target rate), jittered sample-and-hold decimator and quantiser with continuous bit depth and optional TPDF dither.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Bits** | 1 – 24 bits | 8 bits | Bit depth. |
| **Sample rate** | 200 – 96000 Hz | 48000 Hz | Target sample rate. |
| **Jitter** | 0 – 1 | 0 | Clock jitter. |
| **Dither** | on / off | off | TPDF dither before quantisation. |
| **Anti-alias** | on / off | on | Band-limit before decimation. |
{{< /table >}}

Presets: *12-bit sampler*, *4-bit grit*, *8-bit console*, *Aliased crunch*, *Broken toy*.

🎮 **In games:** 8-bit style sound effects in a retro game, or a broken robot voice.

##### Harmonic Exciter

Adds generated high harmonics for presence and air. Component `HarmonicExciter`, in **Add Component > Fronkon Games > Audio > Effects > Distortion > Harmonic Exciter**. Has **Mix** and **Output**.

{{< image src="effects/HarmonicExciter.png" wrapper="col-6 mx-auto">}}

The high band (above the frequency) drives a 2x oversampled harmonic generator; the result is high-passed again (no DC, no low intermodulation) and added to the dry signal.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Frequency** | 1000 – 12000 Hz | 3500 Hz | Band start. |
| **Amount** | 0 – 1 | 0.3 | Amount. |
| **Even harmonics** | 0 – 1 | 0.5 | Even / odd balance. |
| **Drive** | 0 – 30 dB | 12 dB | Generator drive. |
{{< /table >}}

Presets: *Air*, *Bright master*, *Edgy*, *Vocal presence*.

🎮 **In games:** making dialogue cut through a busy battle mix, or adding sparkle to magic pickups.

##### Overdrive

Overdrive, distortion and fuzz with tone and gate. Component `Overdrive`, in **Add Component > Fronkon Games > Audio > Effects > Distortion > Overdrive**. Has **Mix** and **Output**.

{{< image src="effects/Overdrive.png" wrapper="col-6 mx-auto">}}

Tight pre high-pass, mid push, gated clipping stage and tone.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Character** | Overdrive, Distortion, Fuzz | Overdrive | Character. |
| **Drive** | 0 – 48 dB | 18 dB | Drive. |
| **Tone** | 500 – 12000 Hz | 4000 Hz | Tone. |
| **Gate** | -100 – -20 dB | -100 dB | Noise gate threshold (off by default). |
| **Oversampling** | Off, X2, X4, X8 | X4 | Oversampling. |
{{< /table >}}

Presets: *Crunch*, *Fuzz box*, *Gentle grit*, *Lead distortion*, *Radio drive*.

🎮 **In games:** a distorted megaphone or PA system, or the angry roar of a boss in its rage phase.

##### Tape Saturation

Analog tape colour: soft saturation, head bump, HF loss. Component `TapeSaturation`, in **Add Component > Fronkon Games > Audio > Effects > Distortion > Tape Saturation**. Has **Mix** and **Output**.

{{< image src="effects/TapeSaturation.png" wrapper="col-6 mx-auto">}}

Frequency-dependent saturation: pre-emphasis before a soft curve and de-emphasis after it (highs saturate first, like tape), head bump and high-frequency loss.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Drive** | -6 – 30 dB | 6 dB | Drive. |
| **Bias** | 0 – 1 | 0.15 | Bias. |
| **Head bump** | 0 – 6 dB | 2.5 dB | Head bump gain. |
| **Head bump freq.** | 40 – 150 Hz | 90 Hz | Head bump frequency. |
| **HF loss** | 3000 – 20000 Hz | 14000 Hz | High-frequency loss (low-pass). |
| **Oversampling** | Off, X2, X4, X8 | X2 | Oversampling. |
{{< /table >}}

Presets: *Cassette*, *Hot tape*, *Subtle glue*, *Warm tape*.

🎮 **In games:** warm, old-film style music in a noir detective game.

##### Tube Saturation

Warm asymmetric saturation (even harmonics). Component `TubeSaturation`, in **Add Component > Fronkon Games > Audio > Effects > Distortion > Tube Saturation**. Has **Mix** and **Output**.

{{< image src="effects/TubeSaturation.png" wrapper="col-6 mx-auto">}}

Asymmetric triode curve (even harmonics), warmth bell and tone.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Drive** | 0 – 36 dB | 9 dB | Drive. |
| **Even harmonics** | 0 – 1 | 0.4 | Even / odd balance. |
| **Warmth** | 0 – 9 dB | 2 dB | Warmth (low-mid push). |
| **Tone** | 2000 – 20000 Hz | 16000 Hz | Post low-pass. |
| **Oversampling** | Off, X2, X4, X8 | X2 | Oversampling. |
{{< /table >}}

Presets: *Clean warmth*, *Driven valve*, *Hot triode*, *Warm preamp*.

🎮 **In games:** the warm sound of an old jukebox, gramophone or vintage radio in the scene.

##### Wavefolder

Folds the waveform back for bright metallic harmonics. Component `Wavefolder`, in **Add Component > Fronkon Games > Audio > Effects > Distortion > Wavefolder**. Has **Mix** and **Output**.

{{< image src="effects/Wavefolder.png" wrapper="col-6 mx-auto">}}

Smooth sine folder with ADAA and oversampling.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Fold** | 0 – 30 dB | 9 dB | Fold amount. |
| **Symmetry** | -1 – 1 | 0 | Symmetry. |
| **Tone** | 500 – 20000 Hz | 20000 Hz | Post low-pass (off by default). |
| **Oversampling** | Off, X2, X4, X8 | X4 | Oversampling. |
{{< /table >}}

Presets: *Asymmetric buzz*, *Extreme*, *Soft fold*, *West coast*.

🎮 **In games:** aggressive alien weapons, energy shields or monster growls.

##### Waveshaper

Distortion curves with anti-aliasing and oversampling. Component `Waveshaper`, in **Add Component > Fronkon Games > Audio > Effects > Distortion > Waveshaper**. Has **Mix** and **Output**.

{{< image src="effects/Waveshaper.png" wrapper="col-6 mx-auto">}}

Selectable ADAA curves with bias, oversampling and a tone filter.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Curve** | Tanh, Atan, Cubic, Hard, Triode, Chebyshev, SineFold, Rectifier | Tanh | Curve. |
| **Drive** | 0 – 48 dB | 12 dB | Drive. |
| **Bias** | -1 – 1 | 0 | Bias. |
| **Tone** | 500 – 20000 Hz | 20000 Hz | Post low-pass (off by default). |
| **Oversampling** | Off, X2, X4, X8 | X4 | Oversampling. |
| **Quality** | Eco, High | Eco | Oversampling filter quality. |
| **Auto gain** | on / off | on | Automatic gain compensation. |
{{< /table >}}

Presets: *Chebyshev*, *Hard clip*, *Rectifier*, *Sine fold*, *Tanh warmth*, *Triode*.

🎮 **In games:** a damaged radio, a demon voice or the crunchy sound of a cursed item.

#### Dynamics {#dynamics}

##### Compressor

Reduces the volume of loud sounds above the threshold. Component `Compressor`, in **Add Component > Fronkon Games > Audio > Effects > Dynamics > Compressor**. Has **Mix** and **Output**.

{{< image src="effects/Compressor.png" wrapper="col-6 mx-auto">}}

Feed-forward, log-domain gain computer with quadratic soft knee and branching attack / release smoothing (Giannoulis, Massberg, Reiss), peak/RMS blend detector, sidechain high-pass, optional lookahead (reported as latency), linked or independent channels.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Threshold** | -60 – 0 dB | -18 dB | The level above which the signal is compressed. |
| **Ratio** | 1 – 20 :1 | 4 :1 | Compression ratio. |
| **Knee** | 0 – 24 dB | 6 dB | Soft knee width. |
| **Attack** | 0.1 – 200 ms | 10 ms | Attack time. |
| **Release** | 5 – 2000 ms | 100 ms | Release time. |
| **Peak / RMS** | 0 – 1 | 0 | Detector: 0 = peak, 1 = RMS. |
| **Sidechain HPF** | 10 – 500 Hz | 10 Hz | Sidechain high-pass (off by default). |
| **Link** | Linked, Independent | Linked | Channel link. |
| **Lookahead** | 0 – 10 ms | 0 ms | Lookahead in ms Adds the same latency. |
| **Auto Makeup** | on / off | off | Automatic makeup gain. |
| **Makeup** | 0 – 24 dB | 0 dB | Makeup gain. |
{{< /table >}}

Presets: *Dialogue*, *Drum bus glue*, *Gentle master*, *Peak catcher*, *Punchy*, *Vocal leveller*, *Voice chat*.

🎮 **In games:** keeping character dialogue at a steady level during loud combat.

##### De-esser

Reduces sibilance with a split-band compressor. Component `DeEsser`, in **Add Component > Fronkon Games > Audio > Effects > Dynamics > De-esser**. Has **Mix** and **Output**.

{{< image src="effects/DeEsser.png" wrapper="col-6 mx-auto">}}

Split-band: a TPT band-pass isolates the sibilance, a linked detector on that band drives a gain applied to the band only (out = x - band + band * gain), so the rest of the spectrum is untouched.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Frequency** | 2000 – 16000 Hz | 6500 Hz | Centre frequency. |
| **Q** | 0.5 – 4 | 1.5 | Band Q. |
| **Threshold** | -60 – 0 dB | -30 dB | Threshold. |
| **Range** | 0 – 24 dB | 12 dB | Maximum reduction. |
| **Listen** | on / off | off | Listen to the detected band only. |
{{< /table >}}

Presets: *Aggressive*, *Female voice*, *Gentle*, *Harsh cymbals*, *Male voice*.

🎮 **In games:** taming harsh 's' sounds in recorded or AI-generated dialogue lines.

##### Gate

Noise gate and downward expander with hysteresis. Component `Gate`, in **Add Component > Fronkon Games > Audio > Effects > Dynamics > Gate**. Has **Mix** and **Output**.

{{< image src="effects/Gate.png" wrapper="col-6 mx-auto">}}

Hysteresis gate (open / close thresholds) with hold, band-limited linked detector, downward expansion curve limited by the range, attack / release smoothing and optional lookahead.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Open threshold** | -80 – 0 dB | -40 dB | Open threshold. |
| **Close threshold** | -80 – 0 dB | -45 dB | Close threshold. |
| **Ratio** | 1 – 100 :1 | 100 :1 | Expansion ratio. |
| **Range** | 0 – 80 dB | 80 dB | Maximum attenuation. |
| **Attack** | 0.05 – 50 ms | 1 ms | Attack (opening). |
| **Hold** | 0 – 500 ms | 50 ms | Hold. |
| **Release** | 5 – 2000 ms | 100 ms | Release (closing). |
| **High-pass** | 10 – 2000 Hz | 10 Hz | Sidechain high-pass (off by default). |
| **Low-pass** | 1000 – 20000 Hz | 20000 Hz | Sidechain low-pass (off by default). |
| **Lookahead** | 0 – 10 ms | 0 ms | Lookahead. |
{{< /table >}}

Presets: *Drum gate*, *Noise gate*, *Soft expander*, *Tight*, *Voice chat gate*.

🎮 **In games:** removing background noise from voice chat, or making a radio transmission cut off cleanly between words.

##### Leveler

Automatic gain control towards a target level. Component `Leveler`, in **Add Component > Fronkon Games > Audio > Effects > Dynamics > Leveler**. Has **Mix** and **Output**.

{{< image src="effects/Leveler.png" wrapper="col-6 mx-auto">}}

Slow gain rider towards a target RMS with a noise-floor gate. Linked.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Target** | -40 – -6 dBFS | -18 dBFS | Target RMS level. |
| **Speed** | 0.1 – 10 s | 2 s | Time constant. |
| **Max boost** | 0 – 24 dB | 12 dB | Maximum boost. |
| **Max cut** | 0 – 24 dB | 12 dB | Maximum cut. |
| **Noise floor** | -80 – -30 dBFS | -50 dBFS | Noise floor. |
{{< /table >}}

Presets: *Dialogue -18*, *Fast voice chat*, *Music bed -24*, *Slow broadcast*.

🎮 **In games:** evening out the volume of voice chat players with different microphones.

##### Limiter

Brick-wall lookahead limiter with true-peak detection. Component `Limiter`, in **Add Component > Fronkon Games > Audio > Effects > Dynamics > Limiter**.

{{< image src="effects/Limiter.png" wrapper="col-6 mx-auto">}}

Lookahead brick-wall limiter: required gain per frame (linked, optional 4x true-peak estimate), sliding-window minimum (monotonic deque), release smoothing and a moving average of the same window length, so the gain reaches its target before the delayed peak. Latency = lookahead + true-peak delay.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Ceiling** | -24 – 0 dBTP | -1 dBTP | Ceiling. |
| **Input gain** | 0 – 24 dB | 0 dB | Input gain (drive). |
| **Release** | 1 – 1000 ms | 50 ms | Release. |
| **Lookahead** | 0.5 – 10 ms | 2 ms | Lookahead in ms Changing it restarts the limiter. |
| **True peak** | on / off | on | 4x oversampled true-peak detection. |
{{< /table >}}

Presets: *Fast peak catcher*, *Loud master*, *Master -1 dBTP*, *Mobile -3 dB*, *Transparent safety*.

🎮 **In games:** on the AudioListener, preventing clipping when many explosions play at the same time.

##### Multiband Compressor

Compresses up to 5 frequency bands independently. Component `MultibandCompressor`, in **Add Component > Fronkon Games > Audio > Effects > Dynamics > Multiband Compressor**. Has **Mix** and **Output**.

{{< image src="effects/MultibandCompressor.png" wrapper="col-6 mx-auto">}}

2 to 5 bands split by Linkwitz-Riley 24 dB/oct crossovers with all-pass phase compensation (the bands sum to an all-pass, flat magnitude), one linked compressor per band, solo and mute.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Bands** | 2 – 5 | 3 | Number of bands. |
| **Crossovers** | list | 4 items | Crossover frequencies in Hz (ascending). |
| **Band Settings** | list | 5 items | Band settings. |
{{< /table >}}

Presets: *Broadcast*, *Master glue*, *Tame lows*, *Voice presence*.

🎮 **In games:** a master bus that keeps the bass of explosions under control while dialogue stays clear.

##### Soft Clipper

Anti-aliased soft clipping below a ceiling. Component `SoftClipper`, in **Add Component > Fronkon Games > Audio > Effects > Dynamics > Soft Clipper**. Has **Mix** and **Output**.

{{< image src="effects/SoftClipper.png" wrapper="col-6 mx-auto">}}

Memoryless curves with first-order antiderivative anti-aliasing (ADAA), which lowers aliasing without oversampling. Output never exceeds the ceiling.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Drive** | 0 – 36 dB | 0 dB | Drive. |
| **Shape** | Tanh, Cubic, Sine, Hard | Tanh | Curve. |
| **Ceiling** | -24 – 0 dBFS | 0 dBFS | Ceiling. |
{{< /table >}}

Presets: *Gentle*, *Hard clip*, *Hot*, *Sine warmth*.

🎮 **In games:** loudness on arcade-style games, catching peaks of hits and impacts without harsh distortion.

##### Transient Shaper

Shapes attack and sustain independently of the level. Component `TransientShaper`, in **Add Component > Fronkon Games > Audio > Effects > Dynamics > Transient Shaper**. Has **Mix** and **Output**.

{{< image src="effects/TransientShaper.png" wrapper="col-6 mx-auto">}}

Level-independent: the attack amount comes from the difference (dB) between a fast and a slow attack follower, the sustain amount from a slow and a fast release follower. Linked channels.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Attack** | -24 – 24 dB | 0 dB | Attack emphasis. |
| **Sustain** | -24 – 24 dB | 0 dB | Sustain emphasis. |
| **Speed** | 0.25 – 4 | 1 | Time scale of the envelopes. |
{{< /table >}}

Presets: *Dry the room*, *Long sustain*, *More punch*, *Snappy*, *Softer attack*.

🎮 **In games:** making punches and footsteps snappier, or softening the attack of repeated UI sounds.

#### Filters {#filters}

##### Comb Filter

Feed-forward, feedback comb or all-pass with fractional delay. Component `CombFilter`, in **Add Component > Fronkon Games > Audio > Effects > Filters > Comb Filter**. Has **Mix** and **Output**.

{{< image src="effects/CombFilter.png" wrapper="col-6 mx-auto">}}

Smoothed fractional delay (Hermite) per channel.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Mode** | FeedForward, Feedback, AllPass | FeedForward | Structure. |
| **Delay** | 0.1 – 50 ms | 5 ms | Delay. |
| **Feedback** | -0.99 – 0.99 | 0.5 | Feedback / feed-forward gain. |
{{< /table >}}

Presets: *Hollow*, *Metallic*, *Smear*, *Static flange*, *Tube*.

🎮 **In games:** the metallic sound inside a pipe, a ventilation duct or a robot suit.

##### Dynamic EQ

Four bands that react to their own level. Component `DynamicEq`, in **Add Component > Fronkon Games > Audio > Effects > Filters > Dynamic EQ**. Has **Mix** and **Output**.

{{< image src="effects/DynamicEq.png" wrapper="col-6 mx-auto">}}

Four bands; each one has a band-limited detector (band-pass for bells, low/high-pass for shelves) driving the gain of its own biquad: the band is cut only while it is too loud. Linked channels.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Bands** | list | 4 items | EQ bands. |
{{< /table >}}

Presets: *De-harsh*, *Dynamic de-mud*, *Low end control*, *Sibilance shelf*.

🎮 **In games:** removing harshness from the music only when the sound effects get loud.

##### Formant Filter

Vowel resonances with A-E-I-O-U morph. Component `FormantFilter`, in **Add Component > Fronkon Games > Audio > Effects > Filters > Formant Filter**. Has **Mix** and **Output**.

{{< image src="effects/FormantFilter.png" wrapper="col-6 mx-auto">}}

Three parallel band-passes driven by a morphable vowel table.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Vowel (A-E-I-O-U)** | 0 – 4 | 0 | Vowel morph (A, E, I, O, U). |
| **Shift** | -12 – 12 st | 0 st | Formant shift. |
| **Resonance** | 0.25 – 4 | 1 | Resonance multiplier. |
{{< /table >}}

Presets: *Talk box*, *Vowel A*, *Vowel E*, *Vowel I*, *Vowel O*, *Vowel U*.

🎮 **In games:** talking creatures with gibberish vowel voices, like the cute characters of a cozy life-sim game.

##### Graphic EQ

10, 15 or 31-band graphic equalizer. Component `GraphicEq`, in **Add Component > Fronkon Games > Audio > Effects > Filters > Graphic EQ**. Has **Mix** and **Output**.

{{< image src="effects/GraphicEq.png" wrapper="col-6 mx-auto">}}

Constant-Q bells in series, smoothed gains, click-free layout changes.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Layout** | Bands10, Bands15, Bands31 | Bands10 | Band layout. |
| **Gains** | list | 31 items | Band gains. |
{{< /table >}}

Presets: *Bass boost*, *Flat*, *Loudness*, *Smile*, *Telephone*, *Treble boost*, *Vocal presence*.

🎮 **In games:** an in-game options menu that lets the player adjust bass and treble of the music.

##### Parametric EQ

8-band parametric equalizer. Component `ParametricEq`, in **Add Component > Fronkon Games > Audio > Effects > Filters > Parametric EQ**. Has **Mix** and **Output**.

{{< image src="effects/ParametricEq.png" wrapper="col-6 mx-auto">}}

8 bands of RBJ biquads (double state), cascaded Butterworth sections for steep cuts, smoothed frequency/gain/Q at control rate and click-free enable / type changes (crossfade through dry).

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Bands** | list | 8 items | EQ bands. |
{{< /table >}}

Presets: *Air*, *Bass boost*, *De-mud*, *Other room*, *Radio voice*, *Rumble cut*, *Telephone*, *Vocal clarity*.

🎮 **In games:** the muffled sound of a conversation heard through a wall or from the next room.

##### Resonant Filter

Resonant multimode filter (state-variable or ladder). Component `ResonantFilter`, in **Add Component > Fronkon Games > Audio > Effects > Filters > Resonant Filter**. Has **Mix** and **Output**.

{{< image src="effects/ResonantFilter.png" wrapper="col-6 mx-auto">}}

TPT SVF (12/24 dB) and a ZDF ladder. Cutoff and resonance are smoothed at control rate.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Mode** | LowPass, BandPass, HighPass, Notch, Peak | LowPass | Filter response. |
| **Model** | StateVariable12, StateVariable24, Ladder | StateVariable12 | Filter topology. |
| **Cutoff** | 20 – 20000 Hz | 1000 Hz | Cutoff. |
| **Resonance** | 0 – 1 | 0.3 | Resonance. |
| **Drive** | 0 – 24 dB | 0 dB | Input drive. |
{{< /table >}}

Presets: *Acid*, *Notch*, *Telephone band*, *Thin*, *Underwater*, *Warm low-pass*.

🎮 **In games:** muffling all the audio when the player goes underwater, or a low-pass sweep when the player is stunned.

##### Tilt EQ

Brighter or darker around a pivot frequency. Component `TiltEq`, in **Add Component > Fronkon Games > Audio > Effects > Filters > Tilt EQ**. Has **Mix** and **Output**.

{{< image src="effects/TiltEq.png" wrapper="col-6 mx-auto">}}

Complementary low and high shelves around a pivot.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Pivot** | 100 – 5000 Hz | 1000 Hz | Pivot frequency. |
| **Tilt** | -12 – 12 dB | 0 dB | Tilt in dB Positive values are brighter. |
{{< /table >}}

Presets: *Air lift*, *Brighter*, *Darker*, *Warm*.

🎮 **In games:** making the whole mix darker at night or in a cave, and brighter in daylight.

#### Lo-Fi {#lo-fi}

##### Lo-Fi

Band-limit, wow and flutter, crushing, hiss, crackle and hum. Component `LoFi`, in **Add Component > Fronkon Games > Audio > Effects > Lo-Fi > Lo-Fi**. Has **Mix** and **Output**.

{{< image src="effects/LoFi.png" wrapper="col-6 mx-auto">}}

Band-limiting, wow and flutter (modulated fractional delay), bit and rate reduction, and a noise bed (hiss, crackle, hum) that is part of the effect. Latency = the centre of the wow delay (6 ms).

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Low cut** | 20 – 1000 Hz | 80 Hz | Low cut. |
| **High cut** | 1000 – 20000 Hz | 7000 Hz | High cut. |
| **Wow** | 0 – 1 | 0.3 | Wow depth. |
| **Flutter** | 0 – 1 | 0.2 | Flutter depth. |
| **Bits** | 4 – 24 bits | 12 bits | Bit depth. |
| **Sample rate** | 2000 – 48000 Hz | 22050 Hz | Sample rate. |
| **Hiss** | -90 – -20 dB | -60 dB | Hiss level. |
| **Crackle** | 0 – 1 | 0.2 | Crackle amount. |
| **Hum** | -90 – -20 dB | -90 dB | Hum level (off by default). |
| **Hum frequency** | 45 – 65 Hz | 50 Hz | Hum frequency. |
{{< /table >}}

Presets: *Cassette*, *Gramophone*, *Haunted tape*, *Lo-fi beats*, *Old radio*, *Vinyl*.

🎮 **In games:** a vinyl or gramophone record playing in an old mansion, or music from a broken cassette player.

##### Voice Comms

Telephone, radio, walkie-talkie and other voice devices. Component `VoiceComms`, in **Add Component > Fronkon Games > Audio > Effects > Lo-Fi > Voice Comms**. Has **Mix** and **Output**.

{{< image src="effects/VoiceComms.png" wrapper="col-6 mx-auto">}}

Steep band-pass, drive (ADAA), fast compression, codec crushing, random dropouts, static noise floor and a squelch tail fired when the voice stops. Linked channels.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Low cut** | 100 – 1000 Hz | 300 Hz | Low cut. |
| **High cut** | 1000 – 8000 Hz | 3400 Hz | High cut. |
| **Drive** | 0 – 30 dB | 6 dB | Drive. |
| **Compression** | 0 – 1 | 0.5 | Compression. |
| **Codec bits** | 4 – 16 bits | 12 bits | Codec bit depth. |
| **Codec rate** | 4000 – 48000 Hz | 8000 Hz | Codec sample rate. |
| **Dropouts** | 0 – 1 | 0 | Dropouts. |
| **Static** | -90 – -20 dB | -64 dB | Static noise floor. |
| **Squelch level** | -90 – -10 dB | -90 dB | Squelch tail level (off by default). |
| **Squelch length** | 0 – 500 ms | 0 ms | Squelch tail length. |
| **Voice threshold** | -60 – -10 dB | -40 dB | Voice detection threshold. |
{{< /table >}}

Presets: *Bad connection*, *Cockpit radio*, *Police scanner*, *Space helmet*, *Telephone*, *Walkie-talkie*.

🎮 **In games:** radio orders from mission control, walkie-talkie squad chatter or a phone call between characters.

#### Modulation {#modulation}

##### Auto-Pan

Moves the sound between left and right. Component `AutoPan`, in **Add Component > Fronkon Games > Audio > Effects > Modulation > Auto-Pan**. Has **Mix** and **Output**.

{{< image src="effects/AutoPan.png" wrapper="col-6 mx-auto">}}

LFO-driven pan with a selectable law. Stereo pair.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Rate** | 0.02 – 10 Hz | 0.5 Hz | Rate. |
| **Depth** | 0 – 1 | 1 | Depth. |
| **Shape** | Sine, Triangle, Square, SawUp, SawDown, Random | Sine | LFO shape. |
| **Pan law** | Balance0dB, EqualPower3dB, Compromise4_5dB, Linear6dB | EqualPower3dB | Pan law. |
{{< /table >}}

Presets: *Fast flutter*, *Ping-pong*, *Random wander*, *Slow sweep*, *Subtle motion*.

🎮 **In games:** a buzzing fly circling the player's head, or a dizzy effect after an explosion.

##### Auto-Wah

Resonant band-pass driven by the level or an LFO. Component `AutoWah`, in **Add Component > Fronkon Games > Audio > Effects > Modulation > Auto-Wah**. Has **Mix** and **Output**.

{{< image src="effects/AutoWah.png" wrapper="col-6 mx-auto">}}

TPT band-pass swept (per sample) by a linked envelope follower or an LFO.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Mode** | Envelope, Lfo | Envelope | Driver. |
| **Min frequency** | 100 – 2000 Hz | 350 Hz | Lowest frequency. |
| **Max frequency** | 500 – 8000 Hz | 2500 Hz | Highest frequency. |
| **Q** | 0.5 – 12 | 4 | Filter Q. |
| **Sensitivity** | 0 – 36 dB | 18 dB | Envelope sensitivity. |
| **Attack** | 0.5 – 100 ms | 5 ms | Envelope attack. |
| **Release** | 10 – 1000 ms | 120 ms | Envelope release. |
| **Rate** | 0.05 – 10 Hz | 1.5 Hz | LFO rate. |
{{< /table >}}

Presets: *Funk*, *Quack*, *Slow sweep*, *Talking*.

🎮 **In games:** funky music in a 70s themed level, or a weird alien creature vocalization.

##### Chorus

Ensemble of detuned, delayed voices. Component `Chorus`, in **Add Component > Fronkon Games > Audio > Effects > Modulation > Chorus**. Has **Mix** and **Output**.

{{< image src="effects/Chorus.png" wrapper="col-6 mx-auto">}}

Up to 8 voices reading one delay line per channel with decorrelated LFOs (different rates and phases plus slow random drift), spread across the stereo field. Voice count changes fade voices in/out.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Voices** | 1 – 8 | 3 | Voices. |
| **Rate** | 0.05 – 5 Hz | 0.8 Hz | Rate. |
| **Depth** | 0 – 10 ms | 3 ms | Depth. |
| **Delay** | 5 – 40 ms | 15 ms | Base delay. |
| **Spread** | 0 – 1 | 1 | Stereo spread. |
{{< /table >}}

Presets: *Classic*, *Doubler*, *Lush ensemble*, *Wide strings*, *Wobbly*.

🎮 **In games:** a crowd of ghosts whispering, or making a single voice sound like a choir of clones.

##### Flanger

Jet-plane sweeps, optional through-zero. Component `Flanger`, in **Add Component > Fronkon Games > Audio > Effects > Modulation > Flanger**. Has **Mix** and **Output**.

{{< image src="effects/Flanger.png" wrapper="col-6 mx-auto">}}

Short modulated fractional delay with feedback, summed with the direct signal. In through-zero mode the direct path is delayed by the centre of the sweep, so the delay difference crosses zero (tape-style flanging); the latency is then constant (maximum manual + depth).

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Rate** | 0.02 – 5 Hz | 0.25 Hz | Rate. |
| **Depth** | 0 – 10 ms | 2 ms | Depth. |
| **Manual** | 0.1 – 10 ms | 1 ms | Minimum delay. |
| **Feedback** | -0.95 – 0.95 | 0.5 | Feedback. |
| **Through zero** | on / off | off | Through-zero flanging. Adds a constant latency of 20 ms. |
| **Stereo phase** | 0 – 180 ° | 90 ° | Phase offset of the right channel. |
{{< /table >}}

Presets: *Jet*, *Metallic*, *Slow swirl*, *Through zero*.

🎮 **In games:** a jet fly-by, a teleporter whoosh or the sound of time slowing down.

##### Frequency Shifter

Moves every frequency by the same amount (single sideband). Component `FrequencyShifter`, in **Add Component > Fronkon Games > Audio > Effects > Modulation > Frequency Shifter**. Has **Mix** and **Output**.

{{< image src="effects/FrequencyShifter.png" wrapper="col-6 mx-auto">}}

Single-sideband modulation. A Hilbert all-pass pair builds the analytic signal, which is multiplied by a complex carrier: every frequency moves by the same number of Hz (inharmonic).

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Shift** | -2000 – 2000 Hz | 100 Hz | Shift. |
| **Feedback** | 0 – 0.9 | 0 | Feedback. |
{{< /table >}}

Presets: *Alien*, *Barber pole*, *Down shift*, *Spiral*, *Subtle detune*.

🎮 **In games:** an alien language, a corrupted AI voice or the unsettling ambience of another dimension.

##### Phaser

Sweeping notches from an all-pass cascade. Component `Phaser`, in **Add Component > Fronkon Games > Audio > Effects > Modulation > Phaser**. Has **Mix** and **Output**.

{{< image src="effects/Phaser.png" wrapper="col-6 mx-auto">}}

Cascade of first-order all-passes swept by an LFO (coefficients per sample, no zipper), with feedback. The output is the classic 50 / 50 sum, so the notches are deep.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Stages** | 2 – 12 | 6 | All-pass stages (even). |
| **Rate** | 0.01 – 10 Hz | 0.4 Hz | Rate. |
| **Depth** | 0 – 1 | 0.7 | Depth. |
| **Feedback** | -0.95 – 0.95 | 0.5 | Feedback. |
| **Centre** | 100 – 5000 Hz | 800 Hz | Centre frequency. |
| **Stereo phase** | 0 – 180 ° | 90 ° | Phase offset of the right channel. |
{{< /table >}}

Presets: *Classic*, *Deep*, *Fast vibe*, *Resonant sweep*.

🎮 **In games:** a sci-fi force field, a warp drive or a psychedelic hallucination.

##### Ring Modulator

Metallic and robotic tones from a carrier. Component `RingModulator`, in **Add Component > Fronkon Games > Audio > Effects > Modulation > Ring Modulator**. Has **Mix** and **Output**.

{{< image src="effects/RingModulator.png" wrapper="col-6 mx-auto">}}

Input multiplied by a carrier with a smoothed, glide-free frequency.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Frequency** | 1 – 5000 Hz | 440 Hz | Carrier frequency. |
| **Shape** | Sine, Triangle, Square | Sine | Carrier shape. |
| **Drift** | 0 – 1 | 0 | Carrier drift. |
{{< /table >}}

Presets: *Bell metal*, *Drifting sci-fi*, *Ring tremolo*, *Robot voice*, *Square grit*.

🎮 **In games:** a classic robot or Dalek-style voice for androids and enemy drones.

##### Rotary

Rotating speaker with horn, drum and inertia. Component `Rotary`, in **Add Component > Fronkon Games > Audio > Effects > Modulation > Rotary**. Has **Mix** and **Output**.

{{< image src="effects/Rotary.png" wrapper="col-6 mx-auto">}}

A rotating speaker. The mono input is split at 800 Hz (LR4); the horn (highs) gets Doppler (modulated delay) and amplitude modulation, the drum (lows) amplitude modulation, each rotor with its own inertia. Two virtual microphones give a stereo output. Latency = 2 ms centre delay.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Speed** | Slow, Fast, Stop | Slow | Rotor speed. |
| **Acceleration** | 0.1 – 5 s | 1.2 s | Acceleration time. |
| **Drum / horn** | 0 – 1 | 0.5 | Horn / drum balance. |
| **Depth** | 0 – 1 | 0.7 | Depth. |
| **Width** | 0 – 1 | 0.8 | Stereo width. |
{{< /table >}}

Presets: *Fast tremolo*, *Gentle*, *Slow chorale*, *Stopped*.

🎮 **In games:** an old Hammond organ in a church or a jazz bar, or a spinning alarm siren.

##### Tremolo

Rhythmic volume modulation. Component `Tremolo`, in **Add Component > Fronkon Games > Audio > Effects > Modulation > Tremolo**. Has **Mix** and **Output**.

{{< image src="effects/Tremolo.png" wrapper="col-6 mx-auto">}}

Amplitude modulation by a smoothed LFO, per-channel phase offset.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Rate** | 0.05 – 20 Hz | 5 Hz | Rate. |
| **Depth** | 0 – 1 | 0.5 | Depth. |
| **Shape** | Sine, Triangle, Square, SawUp, SawDown, Random | Sine | LFO shape. |
| **Stereo phase** | 0 – 180 ° | 0 ° | Phase offset of the right channel. |
{{< /table >}}

Presets: *Chopper*, *Classic amp*, *Helicopter*, *Slow pulse*, *Stereo*.

🎮 **In games:** the chopping of helicopter blades, or a flickering power supply in a sci-fi base.

##### Vibrato

Periodic pitch modulation. Component `Vibrato`, in **Add Component > Fronkon Games > Audio > Effects > Modulation > Vibrato**. Has **Mix** and **Output**.

{{< image src="effects/Vibrato.png" wrapper="col-6 mx-auto">}}

Pitch modulation with a modulated fractional delay (Hermite). Latency = the centre of the delay swing (maximum depth + 0.5 ms), constant so depth changes never move the audio.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Rate** | 0.1 – 14 Hz | 5 Hz | Rate. |
| **Depth** | 0 – 5 ms | 1 ms | Depth. |
| **Shape** | Sine, Triangle, Square, SawUp, SawDown, Random | Sine | LFO shape. |
| **Stereo phase** | 0 – 180 ° | 0 ° | Phase offset of the right channel. |
{{< /table >}}

Presets: *Gentle*, *Opera*, *Seasick*, *Warped tape*.

🎮 **In games:** a drunk or poisoned status effect, or a dizzy character after a hit.

##### Wow & Flutter

Unstable tape or vinyl playback speed. Component `WowFlutter`, in **Add Component > Fronkon Games > Audio > Effects > Modulation > Wow Flutter**. Has **Mix** and **Output**.

{{< image src="effects/WowFlutter.png" wrapper="col-6 mx-auto">}}

Tape transport instability as a modulated fractional delay: slow wow, fast flutter with noise, and a random drift. All channels share the modulation (one transport). Latency = 8 ms centre delay.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Wow** | 0 – 1 | 0.4 | Wow depth. |
| **Wow rate** | 0.1 – 3 Hz | 0.6 Hz | Wow rate. |
| **Flutter** | 0 – 1 | 0.3 | Flutter depth. |
| **Flutter rate** | 3 – 20 Hz | 7 Hz | Flutter rate. |
| **Drift** | 0 – 1 | 0.2 | Random drift. |
{{< /table >}}

Presets: *Broken machine*, *Old cassette*, *Subtle tape*, *Warped vinyl*.

🎮 **In games:** a warped VHS or cassette in a found-footage horror game.

#### Reverb {#reverb}

##### Convolution Reverb

Partitioned convolution with impulse responses. Component `ConvolutionReverb`, in **Add Component > Fronkon Games > Audio > Effects > Reverb > Convolution Reverb**. Has **Mix** and **Output**.

{{< image src="effects/ConvolutionReverb.png" wrapper="col-6 mx-auto">}}

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Source** | Synthetic, Asset | Synthetic | Impulse response source. |
| **Space** | Room, Chamber, Hall, Plate, Cathedral | Hall | Synthetic space. |
| **Decay Scale** | 0.25 – 3 | 1 | Decay scale of the synthetic space. |
| **Brightness** | 0 – 1 | 0.5 | Brightness of the synthetic space. |
| **Response** | ImpulseResponse | none | Impulse response asset (source Asset). |
| **Pre Delay Ms** | 0 – 200 | 0 | Pre-delay. |
| **Stretch** | 0.5 – 2 | 1 | Stretch. |
{{< /table >}}

Presets: *Bright plate*, *Cathedral*, *Chamber*, *Concert hall*, *Dark hall*, *Small room*.

🎮 **In games:** a realistic cathedral, concert hall or stone room for the level the player is in.

##### FDN Reverb

Rooms and halls with independent low and high decay. Component `FdnReverb`, in **Add Component > Fronkon Games > Audio > Effects > Reverb > FDN Reverb**. Has **Mix** and **Output**.

{{< image src="effects/FdnReverb.png" wrapper="col-6 mx-auto">}}

Pre-delay, 12-tap early reflections, input low-pass and an 8-line FDN with two-band RT60, diffusion and modulation (`FdnCore`). Mono into the late field, stereo out.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Pre-delay** | 0 – 200 ms | 20 ms | Pre-delay. |
| **Size** | 0 – 1 | 0.5 | Size. |
| **Low RT60** | 0.1 – 20 s | 2.5 s | RT60 of the lows. |
| **High RT60** | 0.1 – 20 s | 1.2 s | RT60 of the highs. |
| **Crossover** | 200 – 8000 Hz | 1500 Hz | Low / high crossover. |
| **Diffusion** | 0 – 1 | 0.7 | Diffusion. |
| **Modulation** | 0 – 1 | 0.3 | Modulation. |
| **Early reflections** | 0 – 1 | 0.4 | Early reflections. |
| **Width** | 0 – 1 | 1 | Width. |
| **Input tone** | 1000 – 20000 Hz | 12000 Hz | Input low-pass. |
{{< /table >}}

Presets: *Bathroom*, *Cave*, *Dark ambience*, *Large hall*, *Medium room*, *Small room*.

🎮 **In games:** switching the reverb per area: a small bathroom, a large hall or a deep cave.

##### Gated Reverb

Big reverb cut short by a gate. Component `GatedReverb`, in **Add Component > Fronkon Games > Audio > Effects > Reverb > Gated Reverb**. Has **Mix** and **Output**.

{{< image src="effects/GatedReverb.png" wrapper="col-6 mx-auto">}}

A dense FDN (`FdnCore`) whose output is gated: the gate opens when the input exceeds the threshold, stays open for the gate time after the last hit and closes with the release (the 80s drum sound). The input detector is linked and fast.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Size** | 0 – 1 | 0.4 | Size. |
| **Decay (RT60)** | 0.3 – 10 s | 3 s | RT60 of the ungated reverb. |
| **Gate time** | 20 – 2000 ms | 300 ms | Gate time. |
| **Release** | 5 – 500 ms | 60 ms | Release. |
| **Threshold** | -60 – 0 dB | -30 dB | Trigger threshold. |
{{< /table >}}

Presets: *80s snare*, *Long gate*, *Soft gate*, *Tight gate*.

🎮 **In games:** punchy 80s style drums or big, short impacts in an action or fighting game.

##### Plate Reverb

Dense, bright and smooth plate reverb. Component `PlateReverb`, in **Add Component > Fronkon Games > Audio > Effects > Reverb > Plate Reverb**. Has **Mix** and **Output**.

{{< image src="effects/PlateReverb.png" wrapper="col-6 mx-auto">}}

J. Dattorro's figure-of-eight plate (input diffusers, two cross-coupled tanks with modulated all-passes, damping and decay), delays scaled from 29761 Hz to the running rate and by the size. The decay gain is derived from the loop time so the RT60 of the lows matches the parameter.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Pre-delay** | 0 – 200 ms | 10 ms | Pre-delay. |
| **Size** | 0.25 – 2 | 1 | Size. |
| **Decay (RT60)** | 0.3 – 20 s | 2.5 s | RT60. |
| **Damping** | 0 – 1 | 0.35 | Damping. |
| **Bandwidth** | 0 – 1 | 0.8 | Bandwidth. |
| **Modulation** | 0 – 1 | 0.5 | Modulation. |
{{< /table >}}

Presets: *Bright plate*, *Dark plate*, *Drum plate*, *Long plate*, *Vocal plate*.

🎮 **In games:** a classic smooth reverb on the narrator's voice or on the menu music.

##### Reverse Reverb

Swelling tails that cut off abruptly. Component `ReverseReverb`, in **Add Component > Fronkon Games > Audio > Effects > Reverb > Reverse Reverb**. Has **Mix** and **Output**.

{{< image src="effects/ReverseReverb.png" wrapper="col-6 mx-auto">}}

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Length Seconds** | 0.2 – 2.7 | 1.2 | Swell length. |
| **Shape** | 0 – 1 | 0.6 | Shape 0 linear rise, 1 exponential swell. |
| **Brightness** | 0 – 1 | 0.5 | Brightness. |
{{< /table >}}

Presets: *Bright suck*, *Ghost*, *Long swell*, *Short swell*.

🎮 **In games:** a ghost appearing, a horror jump scare build-up or a spell that charges before it is cast.

##### Shimmer Reverb

Long tails that climb in pitch. Component `ShimmerReverb`, in **Add Component > Fronkon Games > Audio > Effects > Reverb > Shimmer Reverb**. Has **Mix** and **Output**.

{{< image src="effects/ShimmerReverb.png" wrapper="col-6 mx-auto">}}

An 8-line FDN (`FdnCore`) whose output is pitch shifted (two-head granular shifter, equal-power Hann heads), low-passed and fed back into its input. Each pass climbs an interval, building the ethereal octave tails. A soft clip in the loop keeps it bounded at any setting.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Size** | 0 – 1 | 0.7 | Size. |
| **Decay** | 0.5 – 20 s | 6 s | RT60. |
| **Shimmer** | 0 – 1 | 0.5 | Shimmer amount. |
| **Pitch** | -12 – 24 st | 12 st | Shimmer pitch. |
| **Loop tone** | 500 – 16000 Hz | 6000 Hz | Loop low-pass. |
| **Modulation** | 0 – 1 | 0.4 | Modulation. |
{{< /table >}}

Presets: *Endless pad*, *Fifth shimmer*, *Octave shimmer*, *Subharmonic*, *Two octaves*.

🎮 **In games:** a magical pickup, a healing spell or an ethereal heaven-like area.

##### Spring Reverb

Twangy, dripping spring tank. Component `SpringReverb`, in **Add Component > Fronkon Games > Audio > Effects > Reverb > Spring Reverb**. Has **Mix** and **Output**.

{{< image src="effects/SpringReverb.png" wrapper="col-6 mx-auto">}}

Two springs (left / right, slightly different lengths). Each spring is a feedback loop with a delay, a cascade of first-order all-passes (frequency-dependent delay: the chirp of a real spring), a tone low-pass and a small random modulation. The loop gain is derived from the low-frequency loop time.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Tension** | 0 – 1 | 0.5 | Tension. |
| **Decay (RT60)** | 0.3 – 8 s | 2 s | RT60. |
| **Drip** | 0 – 1 | 0.5 | Drip. |
| **Tone** | 1000 – 10000 Hz | 4500 Hz | Tone. |
{{< /table >}}

Presets: *Dark boing*, *Guitar amp*, *Short tight*, *Surf*.

🎮 **In games:** a western saloon, surf music on a radio or an old guitar amplifier.

#### Spectral {#spectral}

##### Codec Artefacts

Low-bitrate codec artefacts (band-limit, quantisation, holes). Component `CodecArtefacts`, in **Add Component > Fronkon Games > Audio > Effects > Lo-Fi > Codec Artefacts**. Has **Mix** and **Output**.

{{< image src="effects/CodecArtefacts.png" wrapper="col-6 mx-auto">}}

Imitates low-bitrate perceptual codecs in the STFT domain: bandwidth limit, bins grouped into log-spaced bands, coarse log-magnitude quantisation relative to the band maximum and spectral holes.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Bands** | 4 – 64 | 20 | Coding bands. |
| **Step** | 0.5 – 24 dB | 6 dB | Magnitude step. |
| **Holes below** | 6 – 80 dB | 30 dB | Hole threshold. |
| **Bandwidth** | 1000 – 20000 Hz | 8000 Hz | Bandwidth. |
| **Frame size** | Size512, Size1024, Size2048, Size4096 | Size1024 | Frame size. |
{{< /table >}}

Presets: *Light compression*, *Low bitrate*, *Streaming glitch*, *Underwater codec*.

🎮 **In games:** a video call with a bad connection, or a low-quality streaming broadcast in a sci-fi city.

##### Harmonizer

Up to four pitch-shifted voices. Component `Harmonizer`, in **Add Component > Fronkon Games > Audio > Effects > Spectral > Harmonizer**. Has **Mix** and **Output**.

{{< image src="effects/Harmonizer.png" wrapper="col-6 mx-auto">}}

One shared phase-vocoder analysis of the mono input, up to four shifted voices with their own synthesis phases, levels and pans (each voice is one inverse FFT).

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Preserve Formants** | on / off | on | Keep the formants of every voice. |
| **Voices** | list | 4 items | Voices. |
{{< /table >}}

Presets: *Choir*, *Major triad*, *Minor triad*, *Octaves*, *Power chord*.

🎮 **In games:** a god-like or demonic voice with several pitches at once.

##### Octaver

Sub-octaves and octave up, zero latency. Component `Octaver`, in **Add Component > Fronkon Games > Audio > Effects > Spectral > Octaver**. Has **Mix** and **Output**.

{{< image src="effects/Octaver.png" wrapper="col-6 mx-auto">}}

Analog-style, zero latency. The input is low-passed for tracking; flip-flops toggled at its zero crossings (with hysteresis) give square waves one and two octaves down, scaled by the input envelope; a full- wave rectifier gives the octave up. Best on monophonic material.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Octave down** | -60 – 6 dB | -3 dB | One octave down. |
| **Two octaves down** | -60 – 6 dB | -60 dB | Two octaves down (off by default). |
| **Octave up** | -60 – 6 dB | -60 dB | One octave up (off by default). |
| **Dry** | -60 – 6 dB | 0 dB | Dry level. |
| **Tone** | 200 – 8000 Hz | 2000 Hz | Tone of the octaves. |
{{< /table >}}

Presets: *Bass octave*, *Octave up*, *Organ*, *Sub only*, *Two octaves down*.

🎮 **In games:** making a monster or a giant sound bigger, with an octave below its voice.

##### Pitch Shifter

Pitch shift with formant preservation (phase vocoder). Component `PitchShifter`, in **Add Component > Fronkon Games > Audio > Effects > Spectral > Pitch Shifter**. Has **Mix** and **Output**.

{{< image src="effects/PitchShifter.png" wrapper="col-6 mx-auto">}}

Phase vocoder with identity phase locking and cepstral formant preservation. The latency is the FFT size (reported).

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Semitones** | -24 – 24 st | 0 st | Shift. |
| **Cents** | -100 – 100 ct | 0 ct | Fine shift in cents. |
| **Preserve formants** | on / off | on | Keep the formants in place. |
| **Formant shift** | -12 – 12 st | 0 st | Extra formant shift. |
| **Quality** | Fast, Normal, High | Normal | Quality (FFT size). |
{{< /table >}}

Presets: *Chipmunk*, *Detune doubler*, *Higher voice*, *Monster*, *Octave down*, *Octave up*.

🎮 **In games:** turning one voice actor into a tiny goblin or a huge troll, or keeping the pitch of sounds during slow motion.

##### Robotizer

Robot or whisper voice (STFT phase replacement). Component `Robotizer`, in **Add Component > Fronkon Games > Audio > Effects > Spectral > Robotizer**. Has **Mix** and **Output**.

{{< image src="effects/Robotizer.png" wrapper="col-6 mx-auto">}}

STFT phase replacement (zero for robot, random for whisper).

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Mode** | Robot, Whisper | Robot | Mode. |
| **Frame size** | Size512, Size1024, Size2048, Size4096 | Size1024 | Frame size (robot pitch = rate / (size / 4)). |
{{< /table >}}

Presets: *Deep robot*, *Robot*, *Rough whisper*, *Whisper*.

🎮 **In games:** the monotone voice of an android, a ship computer or a mech pilot.

##### Spectral Freeze

Holds the current sound as an endless drone. Component `SpectralFreeze`, in **Add Component > Fronkon Games > Audio > Effects > Spectral > Spectral Freeze**. Has **Mix** and **Output**.

{{< image src="effects/SpectralFreeze.png" wrapper="col-6 mx-auto">}}

On freeze, the magnitudes and true frequencies of the current frame are captured and resynthesised forever with phases that keep advancing (no buzzing loop), crossfaded with the live sound.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Freeze** | on / off | off | Freeze. Turning it on captures the current spectrum. |
| **Fade** | 10 – 2000 ms | 200 ms | Crossfade time. |
{{< /table >}}

Presets: *Quick freeze*, *Slow fade*, *Smooth freeze*.

🎮 **In games:** freezing the sound when time stops, holding one moment while the player moves.

##### Vocoder

Channel vocoder with an internal synth carrier. Component `Vocoder`, in **Add Component > Fronkon Games > Audio > Effects > Spectral > Vocoder**. Has **Mix** and **Output**.

{{< image src="effects/Vocoder.png" wrapper="col-6 mx-auto">}}

Channel vocoder with an internal carrier (band-limited saw blended with noise). The mono input (modulator) and the carrier go through matching log-spaced TPT band-pass banks (80 Hz - 8 kHz); each carrier band is scaled by the envelope of its modulator band. Odd and even bands are spread left and right.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Bands** | 8 – 32 | 16 | Bands. |
| **Carrier pitch** | 30 – 600 Hz | 110 Hz | Carrier pitch. |
| **Carrier noise** | 0 – 1 | 0.15 | Carrier noise. |
| **Formant shift** | -12 – 12 st | 0 st | Formant shift. |
| **Q** | 1 – 30 | 6 | Band Q. |
| **Release** | 5 – 500 ms | 60 ms | Envelope release. |
{{< /table >}}

Presets: *Classic robot*, *Deep machine*, *High voice*, *Lo-fi 8 band*, *Whispery*.

🎮 **In games:** a talking spaceship AI, or the synthetic voice of a cyborg villain.

#### Stereo {#stereo}

##### Balance

Left-right balance with selectable pan law. Component `Balance`, in **Add Component > Fronkon Games > Audio > Effects > Stereo > Balance**. Has **Mix** and **Output**.

{{< image src="effects/Balance.png" wrapper="col-6 mx-auto">}}

Smoothed per-channel gains from a pan law. Stereo pair.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Pan** | -1 – 1 | 0 | Pan -1 is full left. |
| **Pan law** | Balance0dB, EqualPower3dB, Compromise4_5dB, Linear6dB | Balance0dB | Pan law. |
{{< /table >}}

Presets: *Centre*, *Hard left*, *Hard right*, *Slight left*, *Slight right*.

🎮 **In games:** tilting the mix towards one ear when the player is wounded on that side.

##### Bass Mono

Mono low end below a cutoff. Component `BassMono`, in **Add Component > Fronkon Games > Audio > Effects > Stereo > Bass Mono**. Has **Mix** and **Output**.

{{< image src="effects/BassMono.png" wrapper="col-6 mx-auto">}}

The side signal is high-passed (Butterworth 12/24 dB), so everything below the cutoff is mono while the mid stays untouched (no crossover phase shift on the mid). Stereo pair.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Cutoff** | 20 – 500 Hz | 120 Hz | Cutoff. |
| **Slope** | Db12, Db24 | Db12 | Slope of the side high-pass. |
{{< /table >}}

Presets: *Club 120 Hz*, *Gentle 80 Hz*, *Sub only 60 Hz*, *Vinyl safe 150 Hz*.

🎮 **In games:** keeping the low end of music and explosions solid on mono speakers and handhelds.

##### Channel Matrix

Up-mix, down-mix and routing between up to 8 channels. Component `ChannelMatrix`, in **Add Component > Fronkon Games > Audio > Effects > Stereo > Channel Matrix**. Has **Mix** and **Output**.

{{< image src="effects/ChannelMatrix.png" wrapper="col-6 mx-auto">}}

Out[o] = Σ M[o][i] in[i] for up to 8x8 channels, coefficients ramped per control block.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Matrix** | list | 64 items | Coefficients, row-major (output * 8 + input). |
{{< /table >}}

Presets: *Identity*, *Stereo to mono*, *Stereo to surround*, *Surround to stereo*, *Swap left and right*.

🎮 **In games:** swapping or remixing channels for a split-screen game where each player hears their side.

##### Crossfeed

Headphone crossfeed (speaker-like stereo). Component `Crossfeed`, in **Add Component > Fronkon Games > Audio > Effects > Stereo > Crossfeed**. Has **Mix** and **Output**.

{{< image src="effects/Crossfeed.png" wrapper="col-6 mx-auto">}}

Each side receives a delayed (0.3 ms), low-passed copy of the other, like speakers heard by both ears. Reduces headphone fatigue on hard-panned material. Stereo pair, level-compensated.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Amount** | 0 – 1 | 0.5 | Amount. |
| **Cutoff** | 300 – 1500 Hz | 700 Hz | Low-pass of the crossfed signal. |
{{< /table >}}

Presets: *Bright*, *Light*, *Natural*, *Strong*.

🎮 **In games:** making a hard-panned retro soundtrack more comfortable on headphones.

##### Haas

Width from a short delay on one side. Component `Haas`, in **Add Component > Fronkon Games > Audio > Effects > Stereo > Haas**. Has **Mix** and **Output**.

{{< image src="effects/Haas.png" wrapper="col-6 mx-auto">}}

Short delay on one channel (precedence effect width). Stereo pair, gliding delay.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Delay** | 0 – 40 ms | 15 ms | Delay. |
| **Side** | Left, Right | Right | Delayed side. |
| **Level** | -24 – 0 dB | 0 dB | Level of the delayed side. |
{{< /table >}}

Presets: *Extreme*, *Lean left*, *Subtle widen*, *Wide*.

🎮 **In games:** widening a mono weapon sound so it feels bigger in a first-person shooter.

##### Mid/Side

Independent gain for mid and side. Component `MidSide`, in **Add Component > Fronkon Games > Audio > Effects > Stereo > Mid Side**. Has **Mix** and **Output**.

{{< image src="effects/MidSide.png" wrapper="col-6 mx-auto">}}

M/S encode, smoothed gains, decode. Stereo pair (channels 0/1).

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Mid** | -60 – 12 dB | 0 dB | Mid gain. |
| **Side** | -60 – 12 dB | 0 dB | Side gain. |
{{< /table >}}

Presets: *Centre focus*, *Mid only*, *Narrower*, *Sides only*, *Wider*.

🎮 **In games:** making the ambience wider while the dialogue stays in the centre.

##### Stereo Widener

Narrows or widens the stereo image. Component `StereoWidener`, in **Add Component > Fronkon Games > Audio > Effects > Stereo > Stereo Widener**. Has **Mix** and **Output**.

{{< image src="effects/StereoWidener.png" wrapper="col-6 mx-auto">}}

Side gain with an optional side high-pass for mono bass. Stereo pair.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Width** | 0 – 2 | 1 | Width 0 is mono, 2 doubles the side. |
| **Bass mono below** | 10 – 500 Hz | 10 Hz | Bass kept mono below this frequency (off by default). |
{{< /table >}}

Presets: *Extra wide*, *Gentle*, *Mono*, *Narrow*, *Wide*.

🎮 **In games:** an immersive wide ambience in an open world, like wind and forest beds.

#### Utilities {#utilities}

##### Channel Tools

Swap, mono sum, per-channel gain, polarity and mute. Component `ChannelTools`, in **Add Component > Fronkon Games > Audio > Effects > Utilities > Channel Tools**.

{{< image src="effects/ChannelTools.png" wrapper="col-6 mx-auto">}}

Smoothed 2x2 matrix on channels 0/1, other channels pass through.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Routing** | Stereo, Swap, MonoSum, LeftOnly, RightOnly | Stereo | Channel routing. |
| **Left gain** | -60 – 12 dB | 0 dB | Left gain. |
| **Right gain** | -60 – 12 dB | 0 dB | Right gain. |
| **Invert Left** | on / off | off | Inverts the polarity of the left channel. |
| **Invert Right** | on / off | off | Inverts the polarity of the right channel. |
| **Mute Left** | on / off | off | Mutes the left channel. |
| **Mute Right** | on / off | off | Mutes the right channel. |
{{< /table >}}

Presets: *Left only*, *Mono sum*, *Phase check*, *Right only*, *Swap channels*.

🎮 **In games:** converting a stereo clip to mono for a 3D positioned sound, or swapping left and right.

##### DC Blocker

Removes DC offset and sub-sonic content. Component `DcBlocker`, in **Add Component > Fronkon Games > Audio > Effects > Utilities > DC Blocker**.

{{< image src="effects/DcBlocker.png" wrapper="col-6 mx-auto">}}

One-pole high-pass with double-precision state. Per-channel.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Cutoff Hz** | 1 – 40 Hz | 10 Hz | Cutoff. |
{{< /table >}}

Presets: *Gentle 5 Hz*, *Rumble 35 Hz*, *Standard 10 Hz*, *Subsonic 20 Hz*.

🎮 **In games:** cleaning procedurally generated audio or synthesized engine sounds.

##### Dehum

Removes mains hum and its harmonics. Component `Dehum`, in **Add Component > Fronkon Games > Audio > Effects > Utilities > Dehum**.

{{< image src="effects/Dehum.png" wrapper="col-6 mx-auto">}}

Bank of notches at the mains frequency and its harmonics.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Mains frequency** | 40 – 70 Hz | 50 Hz | Mains frequency. |
| **Harmonics** | 1 – 8 | 4 | Number of harmonics notched. |
| **Q** | 1 – 100 | 30 | Notch Q. |
{{< /table >}}

Presets: *Deep clean 50 Hz*, *Deep clean 60 Hz*, *Gentle 50 Hz*, *Mains 50 Hz*, *Mains 60 Hz*.

🎮 **In games:** removing the electrical hum from a field recording used as ambience.

##### Dither

TPDF dither with optional noise shaping. Component `Dither`, in **Add Component > Fronkon Games > Audio > Effects > Utilities > Dither**.

{{< image src="effects/Dither.png" wrapper="col-6 mx-auto">}}

TPDF dither with optional error-feedback noise shaping. Per-channel, seeded.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Bits** | 4 – 24 bits | 16 bits | Target bit depth. |
| **Shape** | Tpdf, ShapedFirstOrder, ShapedSecondOrder | Tpdf | Noise shaping. |
| **Quantize** | on / off | on | Quantise to the target bit depth. |
{{< /table >}}

Presets: *16-bit flat*, *24-bit*, *8-bit retro*, *CD 16-bit*, *Noise only*.

🎮 **In games:** when baking sounds to 16-bit, so quiet fade-outs of ambiences do not turn into grainy noise.

##### Gain

Smoothed volume trim with polarity inversion and mute. Component `Gain`, in **Add Component > Fronkon Games > Audio > Effects > Gain**.

{{< image src="effects/Gain.png" wrapper="col-6 mx-auto">}}

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Gain** | -80 – 24 dB | 0 dB | Gain in decibels. |
| **Invert polarity** | on / off | off | Inverts the polarity of the signal. |
| **Mute** | on / off | off | Silences the output (smoothly). |
{{< /table >}}

Presets: *Boost +6 dB*, *Polarity flip*, *Trim -12 dB*, *Trim -6 dB*, *Unity*.

🎮 **In games:** fading or ducking a sound from a script, for example lowering the music during a cutscene.

##### Output Guard

NaN/Inf scrub, DC block, soft limit and hard ceiling. Component `OutputGuard`, in **Add Component > Fronkon Games > Audio > Effects > Utilities > Output Guard**.

{{< image src="effects/OutputGuard.png" wrapper="col-6 mx-auto">}}

NaN/Inf scrub (bit-pattern test, never fast-math), optional DC blocker, optional soft limit and a hard clamp at the ceiling. Safe as the last effect in a chain.

{{< table >}}
| Parameter | Range | Default | Description |
|---|---|---|---|
| **Ceiling** | -24 – 0 dBFS | -0.3 dBFS | Ceiling. |
| **DC block** | on / off | on | Removes DC offset (5 Hz high-pass). |
| **Soft Limit** | on / off | off | Soft limiting below the ceiling. |
| **Knee** | 0 – 12 dB | 3 dB | Width of the soft knee. |
{{< /table >}}

Presets: *Broadcast -2 dB*, *Mobile speakers -3 dB*, *Safety -0.3 dB*, *Soft limit -1 dB*.

🎮 **In games:** as the last effect on the AudioListener, a safety net so a bug never blasts the player's ears.

#### Performance

CPU cost of one stereo instance with its default values, at 48 kHz with 1024-frame buffers (21.33 ms each), measured on a desktop CPU. The percentage is the share of the buffer time spent in the effect. Tiers: **A** up to 64 µs (0.3 %), **B** up to 213 µs (1 %), **C** up to 640 µs (3 %), **D** up to 1.7 ms (8 %).

{{< alert color="warning" >}}
Mobile CPUs can be about three times slower. On low-end devices, prefer tier **A** and **B** effects per source, and put tier **C** and **D** effects (reverbs, spectral) on the AudioListener or on a few shared sources.
{{< /alert >}}

{{< table >}}
| Effect | µs per buffer | % of buffer | Tier |
|---|---|---|---|
| Graphic Eq | 3.6 | 0.02 | A |
| Gain | 4.0 | 0.02 | A |
| DC Blocker | 4.5 | 0.02 | A |
| Output Guard | 5.5 | 0.03 | A |
| Reverse Buffer | 5.7 | 0.03 | A |
| Beat Repeat | 5.8 | 0.03 | A |
| Bitcrusher | 5.9 | 0.03 | A |
| Channel Matrix | 6.2 | 0.03 | A |
| Trance Gate | 6.2 | 0.03 | A |
| Haas | 6.6 | 0.03 | A |
| Balance | 6.8 | 0.03 | A |
| Dynamic Eq | 6.8 | 0.03 | A |
| Bass Mono | 6.9 | 0.03 | A |
| Crossfeed | 7.5 | 0.04 | A |
| Parametric Eq | 7.5 | 0.04 | A |
| Stereo Widener | 7.6 | 0.04 | A |
| Comb Filter | 7.8 | 0.04 | A |
| Channel Tools | 7.9 | 0.04 | A |
| Mid Side | 8.7 | 0.04 | A |
| Glitch | 9.3 | 0.04 | A |
| Dither | 10.7 | 0.05 | A |
| Octaver | 10.9 | 0.05 | A |
| Tilt Eq | 12.1 | 0.06 | A |
| Tape Stop | 12.8 | 0.06 | A |
| Resonant Filter | 13.3 | 0.06 | A |
| Dehum | 15.3 | 0.07 | A |
| Ring Modulator | 19.9 | 0.09 | A |
| Formant Filter | 22.2 | 0.10 | A |
| Flanger | 22.4 | 0.11 | A |
| Auto Pan | 23.0 | 0.11 | A |
| Frequency Shifter | 24.2 | 0.11 | A |
| Tremolo | 24.5 | 0.11 | A |
| Vibrato | 25.7 | 0.12 | A |
| Soft Clipper | 29.5 | 0.14 | A |
| Wow Flutter | 29.9 | 0.14 | A |
| Sample Hold Filter | 30.8 | 0.14 | A |
| Stereo Delay | 33.8 | 0.16 | A |
| Rotary | 34.1 | 0.16 | A |
| Multi Tap Delay | 35.5 | 0.17 | A |
| Reverse Delay | 36.1 | 0.17 | A |
| Auto Wah | 37.9 | 0.18 | A |
| Convolution | 42.4 | 0.20 | A |
| Bass Enhancer | 46.1 | 0.22 | A |
| Lo-Fi | 46.5 | 0.22 | A |
| Leveler | 58.7 | 0.28 | A |
| Gate | 59.8 | 0.28 | A |
| Transient Shaper | 63.7 | 0.30 | A |
| De Esser | 64.4 | 0.30 | B |
| Compressor | 64.8 | 0.30 | B |
| Tape Delay | 66.1 | 0.31 | B |
| Vocoder | 68.6 | 0.32 | B |
| Plate Reverb | 69.6 | 0.33 | B |
| Phaser | 75.7 | 0.35 | B |
| Chorus | 77.0 | 0.36 | B |
| Spring Reverb | 86.5 | 0.41 | B |
| Codec Artefacts | 108.1 | 0.51 | B |
| Voice Comms | 118.7 | 0.56 | B |
| Spectral Freeze | 123.3 | 0.58 | B |
| Harmonic Exciter | 126.2 | 0.59 | B |
| Limiter | 151.2 | 0.71 | B |
| Wavefolder | 171.4 | 0.80 | B |
| Tape Saturation | 178.6 | 0.84 | B |
| Multiband Compressor | 189.2 | 0.89 | B |
| Tube Saturation | 191.1 | 0.90 | B |
| Robotizer | 208.0 | 0.98 | B |
| Overdrive | 230.3 | 1.08 | C |
| Waveshaper | 241.7 | 1.13 | C |
| Gated Reverb | 246.0 | 1.15 | C |
| Shimmer Reverb | 260.9 | 1.22 | C |
| Harmonizer | 264.0 | 1.24 | C |
| FDN Reverb | 295.5 | 1.39 | C |
| Pitch Shifter | 298.7 | 1.40 | C |
{{< /table >}}

The Convolution Reverb row is measured with no impulse response loaded. With the longest impulse response (2.7 s stereo) it costs **117 µs (0.5 %)**, which is tier B. The Reverse Reverb uses the same kernel.

Some tips:

* **Cost scales with the voices, not with the effect count.** Ten sources with a compressor each cost ten compressors. Put shared processing (reverb, master dynamics) on the AudioListener, or route the sounds to one source.
* **Bypass is not free; disabling is.** A bypassed effect still runs, so it can crossfade back in. Disable the component to stop its processing.
* **Oversampling** (distortion, waveshaper, tape and tube) multiplies the cost of the nonlinear stage: X2 is usually enough, and Off is fine for gentle settings.
* **FFT size** (spectral effects) trades latency and smearing for CPU: smaller sizes cost less per buffer.
* **Lookahead** (limiter, compressor, gate) adds latency, not CPU.
* **Bake** sounds that never change: a baked sound costs nothing at run time.
* **Effect Chain** saves one callback per effect, but the DSP cost is the same.
* **Buffer size** (**Project Settings → Audio → DSP Buffer Size**). "Best latency" calls the effects more often with fewer frames; the cost per second barely changes, but the overhead per call does.

#### Limitations

##### Where effects run

Effects run in `OnAudioFilterRead`, on Unity's audio thread, on the GameObject of an **AudioSource** (that source, after its own volume and pitch) or of the **AudioListener** (the whole mix).

{{< alert color="warning" >}}
Effects do **not** insert into the **Audio Mixer**: Unity does not let managed code run inside mixer groups. To process a group of sounds, put the effects on the AudioListener, or route the sounds to a single source.
{{< /alert >}}

An effect on an AudioSource is part of that source's filter chain, so where it sits relative to 3D panning depends on Unity's pipeline and on the spatializer plugin in use. For distance-dependent filtering (occlusion, "behind a wall"), drive an effect on the source from your own distance logic.

##### Threads

* The main thread only writes parameters and reads meters. Both are lock-free: setting a property never blocks the audio thread, and the audio thread never allocates or locks.
* Values reach the effect at the next audio buffer and are smoothed, so automation from `Update` is click-free.
* Enabling or disabling an effect, a domain reload, a device change and a sample-rate change are handled safely.

##### Latency

Most effects have no latency. These report it (`effect.LatencySamples`, shown in the inspector while playing):

{{< table >}}
| Effect | Latency |
|---|---|
| **Limiter**, **Compressor**, **Gate** (lookahead) | The lookahead (0 – 10 ms). |
| **Distortion with oversampling** | 112 samples. |
| **Convolution Reverb**, **Reverse Reverb** | 512 samples. |
| **Spectral effects** (pitch shifter, harmonizer, vocoder, robotizer, freeze, codec) | The FFT size (512 – 4096). |
{{< /table >}}

The dry path of an effect with latency is delayed by the same amount, so **Mix** never comb-filters. Latencies of an AudioSource are not compensated against other sources.

##### Tails

Reverbs and delays keep ringing after the source stops **only while the AudioSource is playing**: Unity stops calling `OnAudioFilterRead` on a source that is not playing. Keep the source playing (with silence) for the length of the tail, put the reverb on the AudioListener, or bake the sound with its tail.

The Reverse Reverb is causal: the swell follows each sound by up to its length (it can not start before the sound).

##### Channels

Effects work with any channel count up to 8. Per-channel effects (filters, dynamics, distortion...) process every channel. Effects built for stereo (stereo tools, reverbs, spectral effects) work on channels 0 and 1; the other channels get a mono version of the result or pass through, depending on the effect. Mono sources are processed as mono.

##### Not included

* Real-time time stretch: impossible on a live stream. For pitch-compensated slow motion, change the AudioSource pitch and use the Pitch Shifter with the inverse interval.
* Standalone loudness meters or spectrum analysers (meters are inside the effects that need them).
* Pitch correction, spectral denoise and a linear-phase EQ.
* No host tempo: the Trance Gate starts its pattern when it is enabled or reset (call `ResetState()` to re-align it).
---
## 🖱️ Real Clicks {#real-clicks}
{{< asset-header youtube="XvD4vDzZTGQ" store="https://assetstore.unity.com/packages/audio/sound-fx/audio-real-clicks-450990" demo="https://fronkongames.github.io/demos-audio/real-clicks/" warn="assets used in video and demo are not included">}}

'**Audio: Real Clicks**' is a collection of **84 multi-sampled click sounds** recorded from real devices: keyboards, mice, gamepads, toggles and other curious objects. Add a component to your button and it will sound like a real one.

* **990 clips.** Every preset has several **press** and **release** variations, so repeated clicks never sound the same.
* **5 categories.** Keyboard (41), Mouse (9), Gamepad (12), Toggle (8) and Misc (14).
* **Every UI system.** uGUI, UI Toolkit and the **Input System**, for keys and buttons outside the UI.
* **Volume, hover, pressure and bursts.** Per-component volume multiplier, automatic hover playback, soft presses playing softer, and fast bursts attenuated so rapid clicks never get harsh.
* **Real return time.** The release sound plays when the key returns, like a physical one.
* **Haptics.** Gamepad rumble (and vibration on mobile) in the same frame as the press sound.
* **No allocations.** A public shared pool (`ClickVoices`) of 16 voices with mixer routing, pause-menu playback and independent 3D transforms.
* **Unified loudness.** All presets are level-matched (-29.9 dBFS RMS median) with true-peak protection, so you can mix them without touching the volume.

#### Requisites

To ensure optimal performance and compatibility, your project must meet the following requirements:

* **Unity:** 6000.3 or higher.
* **uGUI** 2.0.0 (`com.unity.ugui`). The package pulls this in as a dependency.
* **Input System** (optional). Only needed for `ClickInput` and gamepad haptics.
* **Platforms:** all platforms supported by Unity, including **WebGL** and **mobile**.

#### Installation Guide

1. Import **Audio: Real Clicks**. No additional setup is required.
2. Select a GameObject and add the component from **Add Component → Fronkon Games → Audio → Real Clicks → _component_**:
   * **ClickCanvas** on a uGUI Button, Toggle or any other `Selectable`.
   * **ClickLegacy** on a uGUI Button, Toggle, Slider, Dropdown, Scrollbar or InputField.
   * **ClickUIToolkit** on the GameObject with the `UIDocument`.
   * **ClickInput** on any GameObject, and assign it an Input System action.
3. Select the sound **Type** and **Device** in the inspector (or assign a custom **Preset Data** asset), and audition it right away with **Preview Press** / **Preview Release**.
4. Press Play and click!

#### Components

##### ClickCanvas

Requires a `Selectable` on the same GameObject. Pointer down plays the press, pointer up plays the release, pointer enter plays the optional **Hover data**, and keyboard / gamepad **Submit** plays both press and release — all gated on `IsInteractable()`.

{{< image src="real-clicks/ClickCanvas.png" wrapper="col-6 mx-auto">}}

##### ClickLegacy

Backwards-compatible alias that inherits directly from **ClickCanvas** (identical press, release, hover and interactable handling).

{{< image src="real-clicks/ClickLegacy.png" wrapper="col-6 mx-auto">}}

##### ClickUIToolkit

Requires a `UIDocument`. With no **Target Name** it handles pointer down/up (including `Button` pointer capture), optional hover on pointer enter, and navigation submit from every enabled focusable control in the document. Set **Target Name** to restrict handling to a named element or its descendants.

{{< image src="real-clicks/ClickUIToolkit.png" wrapper="col-6 mx-auto">}}

##### ClickInput

Plays from an `InputActionReference`: its start plays the press and its cancel plays the release. The press pressure is evaluated from the triggering control magnitude, so a lightly pressed analog trigger plays softer. Compiled only when the Input System is active (`ENABLE_INPUT_SYSTEM`).

{{< image src="real-clicks/ClickInput.png" wrapper="col-6 mx-auto">}}

All of them share these settings:

{{< table >}}
| | |
|---|---|
| **Type** | Sound category: Keyboard, Mouse, Gamepad, Toggle or Misc. |
| **Device** | The preset of that category (see [presets](#click-presets)). |
| **Preset Data** | Direct `ClickData` asset reference. Kept in sync with **Type** / **Device**, or assign your own custom asset. |
| **Volume** [0-1] | Volume multiplier for this component. Default: 1. |
| **Return time** | Seconds the button takes to return after the release. The release sound plays when it returns; a new press before that skips it. 0 = play immediately. Default: 0.15. |
| **Min pressure volume** [0-1] | Volume of the softest press, used when the press pressure is low. Default: 0.4. |
| **Burst window** | Presses closer together than this many seconds are played softer, so fast bursts do not get loud. 0 = disabled. Default: 0.25. |
| **Burst attenuation** [0-1] | Maximum volume reduction applied to presses inside the burst window. Default: 0.4. |
| **Avoid repeat last** | Avoids playing the exact same clip variation twice in a row when multiple clips exist. Default: on. |
| **Hover data** | Optional `ClickData` preset played automatically on pointer enter (at 70% of the component's **Volume**). |
| **Haptics** | Vibrate the gamepad (or the device on mobile) in sync with the press sound. Default: off. |
| **Haptic intensity** [0-1] | Motor strength of the vibration on a full press. Default: 0.3. |
| **Haptic duration** | Seconds the gamepad vibrates on each press. Default: 0.05. |
{{< /table >}}

`ClickInput` also includes **Manage Action Lifetime** (default: off), which automatically enables its `InputActionReference` if it was disabled and disables it again in `OnDisable`.

{{< alert color="info" >}}
The **Preview Press** and **Preview Release** buttons in the inspector (and on `ClickData` assets) automatically disable when a slot has no clips and fall back to Unity's internal `AudioUtil` preview, so auditioning works even when the open scene has no `AudioListener`.
{{< /alert >}}

#### Demo

Open `Demo/RealClicksDemo.unity` and press Play to explore the full library in an interactive UI Toolkit playground:

{{< image src="real-clicks/RealClicksDemo.png" wrapper="col-10 mx-auto">}}

* Browse all **84 presets** with **↑ / ↓** arrows, **A–Z / Z–A** sorting and **5 category filter toggles** (`Keyboard`, `Mouse`, `Gamepad`, `Toggle`, `Misc`).
* Inspect each sound's title, description, **Category → Device** enum name (ready to select in the inspector) and clip counts inside **About This Sound**.
* Click the central **Press me!** button (or press `Space` / `Enter`) and watch the played variation light up across the **8-pad Press & Release** grids. Click any numbered pad to audition that exact clip.
* Tweak **Random Pitch** (`0.0 – 0.5`) live without modifying preset assets, and toggle **Lofi** to hear the clicks through a lightweight retro filter (sample-rate hold, low-pass and soft saturation).

#### API

Namespace: `FronkonGames.Audio.RealClicks`.

The components play automatically, but you can also drive playback, subscribe to variation events, or configure global mixer routing from your scripts:

```csharp
using FronkonGames.Audio.RealClicks;

// Global routing and pause-menu playback.
ClickVoices.OutputMixerGroup = uiMixerGroup;
ClickVoices.MasterVolume = 0.85f;
ClickVoices.IgnoreListenerPause = true;

// Per-component control and events.
ClickCanvas click = GetComponent<ClickCanvas>();
click.Volume = 0.9f;
click.PressPlayed += (index, clip) => Debug.Log($"Press #{index}: {clip.name}");
click.ReleasePlayed += (index, clip) => Debug.Log($"Release #{index}: {clip.name}");

click.PlayPress();               // Full pressure.
click.PlayPress(0.3f);           // Soft press (0..1).
click.PlayRelease();             // Plays after Return time.
click.PlayHover();               // Plays HoverData if assigned.
click.PlayToggle(isOn);          // Press for on, release for off.
click.PlayClipAt(false, 2);      // Plays press clip at index 2.
```

{{< table >}}
| Member | Description |
|---|---|
| **PlayPress()** | Plays a random press variation at full pressure. |
| **PlayPress(float pressure)** | Plays a random press variation. `pressure` (0..1) is how hard the control was pressed. Presses that come quickly after the previous one play softer. |
| **PlayRelease()** | Plays a random release variation once **Return time** has passed. |
| **PlayHover()** | Plays a random clip from **HoverData** at `Volume * 0.7`. |
| **PlayToggle(bool isOn)** | Calls `PlayPress()` when `true` or `PlayRelease()` when `false`. |
| **PlayClipAt(bool isRelease, int index, float clipVolume = 1f)** | Plays a specific press or release clip variation by array index without mutating the preset. |
| **Data / HoverData** | Gets or sets the assigned `ClickData` assets. |
| **Volume** | Gets or sets the per-component volume multiplier (0..1). |
| **OverridePitchRandomness / PitchRandomnessOverride** | Overrides the preset's pitch randomness at runtime without modifying the asset. |
| **LastPressIndex / LastReleaseIndex** | Array index of the last played press or release clip, or `-1`. |
| **HasPendingRelease** | `true` while a delayed release sound is scheduled. |
| **PressPlayed / ReleasePlayed** | Events raised with `(int index, AudioClip clip)` whenever a variation plays. |
| **ClickUIToolkit.TargetName / Rebind()** | Changes the target element name and re-registers callbacks (for example after swapping UXML). |
| **ClickInput.Action / Rebind()** | Changes the `InputActionReference` and re-subscribes safely. |
{{< /table >}}

#### Click Data

Each preset is a `ClickData` asset (**Create → Fronkon Games → Audio → Real Clicks → Click Data**). You can create your own with your recordings.

{{< image src="real-clicks/ClickData.png" wrapper="col-6 mx-auto">}}

{{< table >}}
| | |
|---|---|
| **Title** | Name of the sound. |
| **Type** | Sound category. |
| **Description** | Source and character of the sound. |
| **Press clips** | Variations played when a control is pressed. One is chosen at random each time. |
| **Press pitch randomness** [0-1] | Maximum linear pitch deviation of the press. For example, `0.1` plays between `0.9` and `1.1`. Default: 0.1. |
| **Release clips** | Variations played when a control is released. |
| **Release pitch randomness** [0-1] | Maximum linear pitch deviation of the release. Default: 0.1. |
{{< /table >}}

All 990 shipped `.wav` clips are loudness-matched to a common target (**-29.9 dBFS RMS** median, with true-peak protection where needed) and imported as **Mono**, **ADPCM**, **Decompress On Load** and **preloaded** for minimal memory usage and instant playback. Tonal toggle presets use `0` pitch randomness to preserve their pitch contours.

```text
Presets/<Category>/<sound-name>.asset
Data/<Category>/Clips/<sound-name>/<sound-name>-press-01.wav
Data/<Category>/Clips/<sound-name>/<sound-name>-release-01.wav
```

#### Voices

`ClickVoices` is a public static pool of **16** `AudioSource` voices shared by every click component. Voices are created once on individual child GameObjects and reused, so steady-state playback does not allocate and 3D voices keep independent world positions. When all voices are busy, the oldest one is stolen.

{{< table >}}
| Member | Description |
|---|---|
| **ClickVoices.OutputMixerGroup** | Optional `AudioMixerGroup` assigned to all click voices. |
| **ClickVoices.MasterVolume** | Global volume multiplier applied to every click voice (default: `1`). |
| **ClickVoices.IgnoreListenerPause** | When `true` (default), UI clicks keep playing while `AudioListener.pause` is `true` (for pause menus). |
| **ClickVoices.Play(clip, volume, pitch)** | Plays a one-shot 2D clip through the shared pool. |
| **ClickVoices.Play(clip, volume, pitch, worldPosition, spatialBlend)** | Plays a clip at an independent 3D world position through the shared pool. |
{{< /table >}}

#### Presets {#click-presets}

##### Keyboard (41)

{{< table >}}
| Preset | Device | Sound |
|---|---|---|
| **ASUS Keyboard (hard)** | `AsusMembraneHard` | Hard keypresses: firm, thuddy bottom-out. |
| **ASUS Keyboard (medium)** | `AsusMembraneMedium` | Medium keypresses: moderate, balanced click. |
| **ASUS Keyboard (gentle)** | `AsusMembraneSoft` | Gentle keypresses: quiet and soft. |
| **ASUS Keyboard (space)** | `AsusMembraneSpace` | Space bar: deep, hollow thock. |
| **IBM Model M (Bucklespring)** | `IbmModelMBucklespring` | Loud, buckling-spring click of a vintage keyboard. |
| **Typewriter keys (daktilo)** | `TypewriterKeysDaktilo` | Typewriter-style key strike and release. |
| **NuPhy Halo75 V2 (vigorous)** | `NuPhyHaloHard` | Hard, forceful presses with a firm bottom-out. |
| **NuPhy Halo75 V2 (shift)** | `NuPhyHaloShift` | Shift key: solid, slightly heavier press. |
| **NuPhy Halo75 V2 (gentle)** | `NuPhyHaloSoft` | Gentle presses: soft and light. |
| **NuPhy Halo75 V2 (space)** | `NuPhyHaloSpace` | Space bar: deep, resonant press. |
| **EPOMAKER x LEOBOG Hi75 (hard)** | `Hi75Hard` | Hard presses: firm, solid bottom-out. |
| **EPOMAKER x LEOBOG Hi75 (knob)** | `Hi75VolumeKnob` | Rotary knob: short, tactile click. |
| **EPOMAKER x LEOBOG Hi75 (medium)** | `Hi75Medium` | Medium presses: balanced, mid-weight click. |
| **EPOMAKER x LEOBOG Hi75 (gentle)** | `Hi75Soft` | Gentle presses: light and quiet. |
| **EPOMAKER x LEOBOG Hi75 (space)** | `Hi75Space` | Space bar: deeper, distinct timbre. |
| **Alpaca (keyBeats)** | `AlpacaKeyBeats` | Balanced, quiet press and release. |
| **Bluealps (keyBeats)** | `BlueAlpsKeyBeats` | Loud, clicky tactile press. |
| **Boxnavy (keyBeats)** | `BoxNavyKeyBeats` | Tactile, clicky press. |
| **Buckling (keyBeats)** | `BucklingKeyBeats` | Buckling-spring style click. |
| **Cream (keyBeats)** | `CreamKeyBeats` | Soft, smooth press. |
| **Mxblue (keyBeats)** | `MxBlueKeyBeats` | Clicky tactile press. |
| **Topre (keyBeats)** | `TopreKeyBeats` | Soft, cushioned thock. |
| **Turquoise (keyBeats)** | `TurquoiseKeyBeats` | Light, crisp press. |
| **Gateron Black Ink (keyboardsounds)** | `GateronBlackInkKeyboardSounds` | Smooth, quiet linear press. |
| **Gateron Red Ink (keyboardsounds)** | `GateronRedInkKeyboardSounds` | Light, smooth linear press. |
| **HolyPanda (keyboardsounds)** | `HolyPandaKeyboardSounds` | Tactile, bright press with a crisp release. |
| **Cherry MX Black (keyboardsounds)** | `MxBlackKeyboardSounds` | Smooth, heavy linear press. |
| **Cherry MX Brown (keyboardsounds)** | `MxBrownKeyboardSounds` | Soft tactile bump with a muted click. |
| **Cherry MX Black - ABS keycaps (Mechvibes)** | `CherryMxBlackAbs` | Smooth, linear press. |
| **Cherry MX Black - PBT keycaps (Mechvibes)** | `CherryMxBlackPbt` | Smooth, linear press with a denser tone. |
| **Cherry MX Blue - ABS keycaps (Mechvibes)** | `CherryMxBlueAbs` | Clicky tactile press. |
| **Cherry MX Blue - PBT keycaps (Mechvibes)** | `CherryMxBluePbt` | Clicky tactile press with a denser tone. |
| **Cherry MX Brown - ABS keycaps (Mechvibes)** | `CherryMxBrownAbs` | Soft tactile press. |
| **Cherry MX Brown - PBT keycaps (Mechvibes)** | `CherryMxBrownPbt` | Soft tactile press with a denser tone. |
| **Cherry MX Red - ABS keycaps (Mechvibes)** | `CherryMxRedAbs` | Light, linear press. |
| **EG Crystal Purple (Mechvibes)** | `EgCrystalPurple` | Clean, bright press with a crisp release. |
| **EG Oreo (Mechvibes)** | `EgOreo` | Thocky, muted press with a deep release. |
| **Topre Purple Hybrid - PBT keycaps (Mechvibes)** | `TopreHybridPurplePbt` | Soft, cushioned thock with a denser tone. |
| **UHK60 (medium)** | `UhkSilentPinkMedium` | Medium presses: balanced, quiet click. |
| **UHK60 (gentle)** | `UhkSilentPinkSoft` | Gentle presses: soft and light. |
| **UHK60 (space)** | `UhkSilentPinkSpace` | Space bar: deeper, hollow tone. |
{{< /table >}}

##### Mouse (9)

{{< table >}}
| Preset | Device | Sound |
|---|---|---|
| **ASUS Mouse** | `AsusCheapMouse` | Hollow click on the main button. |
| **Logitech MX Ergo trackball mouse** | `ErgoTrackball` | Trackball button: smooth, balanced click. |
| **Chat (Mechvibes)** | `MechvibesChat` | Chat button: soft, plasticky click. |
| **Ping (Mechvibes)** | `MechvibesPing` | Ping button: bright, short click. |
| **Vibrate (Mechvibes)** | `MechvibesVibrate` | Vibrate button: deep, buzzy click. |
| **Wooden (Mechvibes)** | `MechvibesWooden` | Wooden button: dry, woody click. |
| **Logitech MX Master 3** | `LogitechMxMaster3` | Main button: crisp, quiet click. |
| **SteelSeries Rival 3 (middle button)** | `Rival3MiddleButton` | Middle button: softer, muted click. |
| **SteelSeries Rival 3 (left click)** | `Rival3` | Left click: crisp, clean click. |
{{< /table >}}

##### Gamepad (12)

{{< table >}}
| Preset | Device | Sound |
|---|---|---|
| **Beatmania IIDX buttons** | `IidxArcade` | Arcade-style button: firm, clicky press with a sharp release. |
| **PS5 (clicky)** | `DualSenseClicky` | Mute button: crisp, clicky press. |
| **PS5 (double)** | `DualSenseDoubleTap` | Back trigger (L2/R2): quick double-tap click. |
| **PS5 (dull)** | `DualSenseFaceButtons` | Face buttons: soft, muted press. |
| **PS5 (paddle)** | `DualSensePaddle` | Back trigger (L2/R2): light, paddle-like press and release. |
| **PS5 (snappy)** | `DualSenseSnappy` | PS button: snappy, bright press. |
| **Steam Deck (Clicky)** | `SteamDeckClicky` | Analog stick: clicky, precise press. |
| **Steam Deck (Distorted)** | `SteamDeckDistorted` | Back trigger (L2/R2): harsh, distorted snap. |
| **Steam Deck (Metallic)** | `SteamDeckMetallic` | Shoulder button (L1/R1): metallic tap. |
| **Steam Deck (Resonant)** | `SteamDeckResonant` | Back trigger (L2/R2): resonant, hollow tap. |
| **Steam Deck (Squelchy)** | `SteamDeckSquelchy` | D-pad: soft, squelchy press. |
| **Steam Deck (Standard)** | `SteamDeckStandard` | A/B/X/Y buttons: neutral, standard click. |
{{< /table >}}

##### Toggle (8)

{{< table >}}
| Preset | Device | Sound |
|---|---|---|
| **Guitar Toggle (off)** | `GuitarPickupOff` | Toggle off: short, mellow click. |
| **Guitar Toggle (on)** | `GuitarPickupOn` | Toggle on: bright, clean click. |
| **Lock (closed)** | `LockClosed` | Closing: solid, metallic clunk. |
| **Lock (open)** | `LockOpen` | Opening: sharp, metallic snap. |
| **Synthesized button, off** | `SynthReleaseDown` | Off state: short, low synth blip. |
| **Synthesized button, on** | `SynthReleaseUp` | On state: bright synth blip. |
| **Tonal (off)** | `GuitarTonalOff` | Off state: muted, low pluck. |
| **Tonal (on)** | `GuitarTonalOn` | On state: clean, bright pluck. |
{{< /table >}}

##### Misc (14)

{{< table >}}
| Preset | Device | Sound |
|---|---|---|
| **Camera Latch** | `CameraFilmLatch` | Latch popping open: sharp, mechanical snap. |
| **Carson MicroFlip** | `MicroscopePowerSwitch` | Small flip switch: crisp, mechanical click. |
| **Heated Blanket** | `HeatedBlanketSwitch` | Tactile button: soft, plasticky press. |
| **KVM Switch** | `KvmSwitch` | Push button: firm, short click. |
| **LED Blacklight** | `LedBlacklightSwitch` | Switch: sharp, plastic click. |
| **Rubber Buttons** | `LowThumps` | Soft rubber buttons: low, muffled thump. |
| **Dice Popper** | `DicePopper` | Plastic dome popping: sharp, springy pop. |
| **Dice Popper (empty)** | `DicePopperEmpty` | Plastic dome popping with no dice inside: hollower, lighter pop. |
| **Raddy (high)** | `RaddyRadioHigh` | High-pitched button press: bright, crisp click. |
| **Raddy (low)** | `RaddyRadioLow` | Low-pitched button press: deep, soft thud. |
| **Raddy (medium)** | `RaddyRadioMedium` | Mid-pitched button press: balanced click. |
| **Treadmill Remote (flinty)** | `TreadmillFlinty` | Flinty, sharp button click. |
| **Treadmill Remote (pitched)** | `TreadmillPitched` | Pitched button tone: clean, tonal click. |
| **Treadmill Remote (sharp)** | `TreadmillSharp` | Sharp, hard button snap. |
{{< /table >}}
#### Credits

The sounds used are modifications from these wonderful open source projects:

* [Button Sounds](https://github.com/joshwcomeau/button-sounds) by Josh Comeau (MIT).
* [Mechvibes](https://github.com/hainguyents13/mechvibes) by Hải Nguyễn (MIT), presets `mechvibes-*`.
* [keyboardsounds](https://github.com/nathan-fiscaletti/keyboardsounds) (GPL-3.0), presets `keyboardsounds-*`.
* [keyBeats](https://github.com/YugBhanushali/keyBeats) (MIT), presets `keybeats-*`.
* [Bucklespring](https://github.com/zevv/bucklespring) (GPL-2.0), preset `bucklespring-*`.
* [daktilo](https://github.com/orhun/daktilo) (MIT or Apache-2.0), preset `daktilo-*`.

You can find the licenses in the file `Third Party Notices.md` included with the asset.

#
---
## F.A.Q.

##### _Can I use the effects in an Audio Mixer group?_

**No.** Unity does not let managed code run inside mixer groups. Put the effects on the **AudioListener** to process the whole mix, or route the sounds to a single AudioSource.

##### _Why does my reverb tail cut off when the sound stops?_

Unity stops processing an AudioSource when it stops playing. Keep the source playing (with silence) for the length of the tail, put the reverb on the AudioListener, or **bake** the sound with its tail.

##### _Why is there no sound the first time I press Play?_

The first Play after a script reload can be silent for a moment while **Burst** compiles the effects. Builds are compiled ahead of time.

##### _Do the effects work on mobile?_

**Yes.** Mobile CPUs are slower: check the [performance](#performance) table and prefer the cheaper effects on each source.

On **WebGL**, Unity does not run `OnAudioFilterRead`, so the effects can not process audio in real time. **Bake** the sounds instead.

##### _Why do my clicks not play the release sound?_

The release sound plays when the button **returns** (**Return time**). If you press again before that, only the press is heard, like on a real keyboard. Set **Return time** to 0 to play it immediately.

##### _Do I need the Input System?_

**No.** It is only needed for `ClickInput` and for gamepad haptics. Everything else works with uGUI and UI Toolkit.

##### _Can I route Real Clicks through an Audio Mixer or keep them audible while paused?_

**Yes.** Use `ClickVoices.OutputMixerGroup` to assign a mixer group, `ClickVoices.MasterVolume` for global level control, and `ClickVoices.IgnoreListenerPause` (enabled by default) so pause-menu buttons keep sounding when `AudioListener.pause = true`.

##### _Does Real Clicks work on WebGL and mobile?_

**Yes.** Real Clicks uses standard `AudioSource` playback with no Burst or `OnAudioFilterRead` dependency, so it works on every platform supported by Unity.

---
## Support

Do you have any problem or any suggestions? Send me an email to **fronkongames@gmail.com** and I'll be happy to help you.

If you want to report an error, it helps a lot if you include the [Unity log file](https://docs.unity3d.com/Manual/LogFiles.html).

{{< rawhtml >}}
<br><center><h4>
{{< /rawhtml >}}

{{< alert color="warning" >}}
If you are happy with this asset, consider writing a review in the store.

Thanks!
{{< /alert >}}

{{< rawhtml >}}
</center></h4>
{{< /rawhtml >}}
