// Explicit offline asset generation only. Never run this file from the web server.
import { readFileSync, writeFileSync, existsSync, renameSync } from 'node:fs'
import { setTimeout as sleep } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('../', import.meta.url)))
const key = process.env.FAL_KEY
if (!key || !process.argv.includes('--generate'))
  throw new Error('Set FAL_KEY and explicitly add --generate to run paid generation.')
const scores = {
  abyss: [
    57.6,
    'Instrumental extreme metal combat theme inside a colossal ruined cathedral. 100 BPM, 4/4, 24 bars of a punishing, slow headbanging deathcore and funeral doom groove with a relentless double kick under it. BAR ONE BEAT ONE hit a devastating Drop E, bass and full kit together. No intro, no buildup. Cavernously deep distorted eight string guitar tone, huge hard panned double tracked rhythm guitars, gritty grinding bass, chest crushing low mids. A very distinct sinister four-note dissonant riff: lurching staggered palm muted chugs, violent stops, ringing tritone bends and pick scrapes. Titanic snare on the half time beat, thunderous tom rolls, fast double bass drum bursts like an avalanche. At bar 9 a heavier breakdown with spine chilling high guitar dissonance hanging over the chugs, final 8 bars bring the main riff back. Subterranean pipe organ pedal barely audible beneath the band. Oppressive, terrifying, no heroic or uplifting chords. Modern articulate full-band metal studio production. No lead solo, absolutely no vocals, no words, no choir. Stay heavy right through the last beat for looping, no fade.',
  ],
  inferno: [
    3.9,
    'A single terrifying infernal giant bursts out of a flooded crypt. Instant ferocious guttural attack, a huge dual pitched human-like anguished scream nested inside an impossibly low animal throat roar. The wet throat opens wider, peaks, then a long ragged hollow resonant exhale hanging in stone arches. Immense visceral horror creature sound, real close expressive throat detail, clean cinematic field recording, no music no words no impacts.',
  ],
  bellow: [
    3.25,
    'A colossal iron-masked demon bellows through broken brass. Starts instantly with a very low snorting growl, swells to a terrifying pitch descending guttural double voice which rattles the metal, ends on a shuddering rasp. Massive, resonant, detailed monster vocal, close perspective. Only the beast. No music, no spoken words.',
  ],
  screech: [
    1.68,
    'A sudden vicious shrieking snarl of a thin quadruped crypt ghoul lunging out of a grave. A short sharp wet rasp breaks into a terrified high chittering scream then cuts off. Distinctive creepy organic creature vocal, immediate attack, very close and visceral. No words. No music.',
  ],
  howling: [
    2.52,
    'An unholy hollow agonized howl from the open mouth of a tall eyeless revenant, starting hard on a rasping low note rising into a split vowel scream. A second hoarser throat underneath splits into a gravelly growl, dropping rapidly in pitch. A single organic creature call, realistic throat vibrations, no words or music, no background.',
  ],
  tollSub: [
    4.75,
    'One enormous rolling low frequency thunderclap inside a cavernous stone cathedral, immediate deep impact, cascading sub bass rumbles with long waves of resonating iron and rattling masonry, rolling away into silence. Weight and depth, clear texture even on nearfield monitors, powerful cinematic low end. No melody, no music, no voices.',
  ],
  gasp: [
    1.24,
    'One involuntary close mic terrified breath intake from an adult man recoiling in sudden mortal fear. A sharp short startled inhale catching in his throat, a stifled breath through his teeth and silence. Natural intimate, dry, no words, no scream, no reverb, no environment or music.',
  ],

  music: [
    57.6,
    'Original dark gothic industrial metal combat track for an intense first person action game in a flooded cathedral. Start immediately on the heaviest riff, absolutely no intro. Drop A down-tuned distorted double tracked 8 string electric guitars, brutal memorable syncopated palm-muted chugging riff, tritone accents, pounding acoustic double-kick drums and huge snare, menacing distorted bass, distant pipe organ and sinister string dissonance far behind the guitars. 150 BPM, 4/4. Keep driving forward, vary the riff with a crushing half time breakdown after 16 bars, then return to the main riff. Instrumental only, no singing or speech. Tight, dark, massive polished modern production. End in rhythm for a loop with no fade.',
  ],
  ambience: [
    19,
    'A huge empty flooded medieval cathedral at night, deep ominous resonating air and low distant spectral moaning wind in the stone arches. Distinct isolated water drops echo over softly lapping water, faint creak of an old chain. Intimate atmospheric stereo horror ambience. No music, no speech. Seamless.',
  ],
  bell: [
    7,
    'One single massive cracked bronze funeral bell strike on the very first instant. Deep detuned menacing cathedral church bell with a hard clang and a long sub bass growling dissonant metallic ringing tail across stone vaults. One toll only.',
  ],
  hit: [
    0.55,
    'Instant hard wet crunchy impact, puncture and splitting wood sound layered with a small metallic clink. Short dry isolated fantasy game sound.',
  ],
  die: [
    2.1,
    'A single demonic hollow breath escapes with an agonized otherworldly growl, unraveling into a sudden flurry of dry fluttering moth wings. Sinister monster death sound, no words.',
  ],
  attack: [
    1.2,
    'Sudden aggressive snarl of an inhuman hooded demon, guttural rasp inside a resonant metal mask followed by a fast claw slash in air. Close, no speech.',
  ],
  hurt: [0.7, 'A deep sudden male grunt of pain, one short rough exhale, dry close up sound. No speech.'],
  step: [
    0.65,
    'A single heavy leather boot step splashing in an inch of shallow water on stone, sharp close wet slap, one step only.',
  ],
  ...{
    blastA: [
      1.55,
      'A single enormous dark fantasy impact at the very start. Explosive crack of splintering dense oak, a violent compressed air blast, chest-hitting bass punch, one heavy iron clunk in the tail. Close microphone. Raw physical cinema sound, isolated, no music or voice.',
    ],
    blastB: [
      1.38,
      'One sudden devastating mechanical slam at time zero. Deep concussive air burst, cracking hardwood, a massive spring-loaded iron carriage recoils with a gritty short metal chatter. Extremely powerful, natural, dark, isolated film Foley, no synth.',
    ],
    blastC: [
      1.47,
      'A single explosive tension release with a thunderous low wooden bang and rushing air at the start, then a heavy metallic catch. Intimate massive impact, tactile low mid body and short decay. One event. Realistic horror film Foley.',
    ],
    latchA: [
      0.71,
      'One chunky double clack of a heavy rusted iron latch sliding home inside a solid wood housing. Dry close microphone, real gritty foley. No high ringing tone.',
    ],
    latchB: [
      0.66,
      'Short violent scrape and dry lockup of a heavy iron ratchet, crunchy mechanical texture with deep hardwood knock, one action, recorded close.',
    ],
    impactA: [
      0.82,
      'One instant deep moist crunch of a thick sodden oak board splitting, followed by tiny splinters falling. Natural visceral weight, low thud, isolated close horror Foley.',
    ],
    impactB: [
      0.83,
      'Single thick wet impact, heavy sack of soaked leather and snapping wood hitting stone hard. Short organic splat and bass thud at the start. Very close, isolated.',
    ],
    fracture: [
      1.25,
      'One heavy hammer-like resonant blow shattering an ancient bronze death mask. Violent ripping metal crack, handful of fragments scattering on stone. Real, weighty and short. No music.',
    ],
    stone: [
      1.02,
      'One hard wooden object striking ancient wet flagstone with huge force, a gritty stone chip, splinters, short rattling decay. Direct close sound. No music.',
    ],
    chain: [
      2.18,
      'A heavy rusted hanging iron chain slowly dragged across damp rough stone behind the listener, distinct uneven rumbling links, dying clank. Close natural horror Foley. No ambient bed.',
    ],
    breath: [
      2.65,
      'An ancient inhuman creature draws one strained ragged inhalation through the slits in a corroded hollow metal mask. Low wet vocal fry, chilling close breath, no words or music.',
    ],
    rush: [
      1.35,
      'Horror creature abruptly lunges past, a low ferocious chest snarl, rushing wet robes and claws scraping. Close dry recording of a single attack, no words.',
    ],
    crawler: [
      1.34,
      'Single rapid lunge of a many-limbed crawling creature splashing, its hoarse animal screech and rasping claws very close, brutal and organic, no words or music.',
    ],
    warden: [
      2.03,
      'Massive cathedral guardian, impossibly deep bellowing roar through a resonating iron helmet, terrifying baritone animal chest growl swelling then dying away, singular, no language.',
    ],
    deathA: [
      2.22,
      'A monster collapses with a short anguished low roar that runs out of air into wet raspy rattling breaths, one dark naturalistic horror creature vocalization. Dry, no words.',
    ],
    deathB: [
      1.91,
      'One sharp strained inhuman cry ending in a choked rattle, gritty rasping throat, intimate frightening animal performance. Isolated, no music or dialogue.',
    ],
    mask: [
      1.86,
      'A heavy dented bronze mask drops into one inch of water on a stone floor, hollow metallic clonk, brief splash, wobbles to a stop. Single natural close Foley event.',
    ],
    rise: [
      2.2,
      'Something very large hauls itself out of black water. Sudden low bubbling upheaval, heavy soaked fabric dragging, cascading water then dripping. One event, close stereo Foley.',
    ],
    waterA: [
      1.06,
      'A single heavy body movement in shallow water, intimate low slosh, hollow bubbles and little scattered droplets. Dry close-up natural field recording.',
    ],
    waterB: [
      1.16,
      'One sharp splash in ankle deep water as a heavy foot lifts, short slapping sound with a scatter of falling water droplets. Isolated close microphone.',
    ],
    bootA: [
      0.72,
      'One individual heavy leather boot step down onto a shallow puddle on stone, solid heel thump and splash together. Close single step. No echo.',
    ],
    bootB: [
      0.78,
      'Single weighty wet leather boot footstep on flooded stone flooring, low crunchy sole contact and short squelching splash. Close isolated Foley, one step only.',
    ],
    dash: [
      0.79,
      'A person in heavy soaked clothing suddenly darts past the microphone, violent rustle of leather, moving air and a short burst of water. One natural movement, no digital effects.',
    ],
    empty: [
      0.55,
      'A single heavy dry mechanical misfire clunk of rusty iron against old wood, low dull and tactile, very short, no chime.',
    ],
    gather: [
      0.85,
      'A gloved hand quickly gathers three heavy wooden shafts in one motion. Solid wood knocks together with a leather rustle. Close realistic rough Foley, no chime or music.',
    ],
    exhale: [
      2.66,
      'Exhausted adult man catches his breath after exertion. One close ragged low inhale and a long shuddering exhale, raw and human, no words, isolated, no room sound.',
    ],
    drip: [
      2.05,
      'A single distinct large drop of water falls into a deep still puddle in a vast empty stone crypt. Clear plop followed by a long delicate natural echo. No melody.',
    ],
    voices: [
      9.8,
      'Distant low bass male monastic choir, a single continuous ominous whispered vowel growing into a grave sustained low D note, a breathy dark liturgical drone in a massive stone abbey. Natural massed human voices with long cathedral reverb, no instruments, no words, no melody.',
    ],
    vault: [
      11.2,
      'Seamless dark horror ambience, spacious low pressure rumble of night wind passing through a crypt, distant stone settling and subsonic groaning of the building, terrifying slow movement of air, empty, no music or voices.',
    ],
  },
  ...{
    fissure: [
      1.6,
      'A sudden deep fracture bursting open underfoot. Ancient massive stone floor plates grind against each other with a ripping crack at the very start. Violent low earthy upheaval in a huge crypt. Dark naturalistic cinematic Foley, one event, no music.',
    ],
    rubble: [
      1.9,
      'A heavy stone slab splits apart, broken slate fragments and handfuls of gravel skitter, bounce and tumble onto a wet stone floor, starting immediately. Intimate stereo Foley, short crunchy granular decay. No music.',
    ],
    warning: [
      1.5,
      'High overhead in an old vaulted church, a heavy loose roof stone is about to break free. Ominous escalating strain of grinding rock, one sharp creak then fine falling grit. Tense, dry close sound effect. No crash, no voice.',
    ],
    crash: [
      2.3,
      'A single massive rock smashes onto flooded paving slabs with a thunderous deep impact at time zero. Crushing stone, then debris clattering and a huge short splash. Resonant physical location recording inside a stone cathedral. No music.',
    ],
    whisper: [
      3.5,
      'Terrifying intimate whisper from right behind the listener, multiple softly rasping inhuman voices breathing indistinct syllables in unison, rising, then cut abruptly by an inhalation. Chilling ASMR horror. No intelligible words, no music.',
    ],
    shriek: [
      3.2,
      'A piercing distant animal-like shriek that begins hoarse and rises into a terrible inhuman howl echoing from deep inside abandoned underground catacombs, natural long decay. Horror film creature voice, no language, no music.',
    ],
    bones: [
      0.8,
      'One visceral deep rapid crack of dense wet branches under immense pressure, two sharp dry splinter snaps inside a heavy punch. Horrifying intimate organic foley, immediate isolated, no voice.',
    ],
    stagger: [
      1.1,
      'One sudden forceful adult masculine grunt of pain, sharp expelled breath then gasping for air, uncomfortably close, dark and raw. No words or music, very dry.',
    ],
    pulse: [
      1,
      'Single natural human heartbeat, deep muffled lub dub double pulse heard from inside a chest. Distinct powerful low first beat followed by quieter second beat then silence. No music.',
    ],
    drag: [
      2.5,
      'Long bony claws scraping slowly and unevenly over coarse slate very close to the ear, an ominous coarse low scraping with trembling high rasps. Dark isolated horror Foley, no voices.',
    ],
    growl: [
      2.1,
      'Something impossibly large and alive is breathing through a narrow iron grate. Very low vicious quiet guttural creature growl with a wet rattle in its chest, a suppressed hiss trailing off. Real animal texture, terrifying and close, no speech, no music.',
    ],
  },
}
const manifest = JSON.parse(readFileSync('audio/eleven.json', 'utf8'))
async function api(url, body) {
  const u = new URL(url)
  if (u.origin !== 'https://queue.fal.run') throw Error('Unexpected queue')
  const response = await fetch(u, {
    headers: { Authorization: 'Key ' + key, 'Content-Type': 'application/json' },
    method: body ? 'POST' : 'GET',
    body: body && JSON.stringify(body),
    redirect: 'error',
    signal: AbortSignal.timeout(35000),
  })
  if (!response.ok)
    throw Error(
      'fal ' + response.status + ' ' + (await response.text()).replaceAll(key, '[redacted]').slice(0, 170),
    )
  return response.json()
}
async function generate(name) {
  const file = 'audio/' + name + '.mp3',
    jobFile = 'tools/.' + name + '.queue'
  if (!existsSync(file)) {
    const [seconds, text] = scores[name],
      song = name === 'music' || name === 'abyss'
    const model = song ? 'elevenlabs/music/v2.5' : 'elevenlabs/sound-effects/v3'
    const job = existsSync(jobFile)
      ? JSON.parse(readFileSync(jobFile))
      : await api(
          'https://queue.fal.run/' + model,
          song
            ? { prompt: text, music_length_ms: Math.round(1000 * seconds), force_instrumental: true }
            : {
                text,
                duration_seconds: seconds,
                loop: name === 'ambience' || name === 'vault',
                prompt_influence: 0.48,
              },
        )
    writeFileSync(jobFile, JSON.stringify({ status_url: job.status_url, response_url: job.response_url }))
    console.log(name, 'queued')
    for (let i = 0; i < 180; i++) {
      const s = await api(job.status_url)
      if (s.status === 'COMPLETED') break
      if (!['IN_QUEUE', 'IN_PROGRESS'].includes(s.status)) throw Error('queue ' + s.status)
      await sleep(2200)
    }
    const out = await api(job.response_url)
    const link = new URL(out.audio.url)
    if (
      link.protocol !== 'https:' ||
      !(
        /\.fal\.media$/.test(link.hostname) ||
        link.hostname === 'storage.googleapis.com' ||
        link.hostname === 'fal.media'
      )
    )
      throw Error('Check audio host ' + link.hostname)
    const data = await fetch(link, { signal: AbortSignal.timeout(45000) })
    if (!data.ok) throw Error('download ' + data.status)
    const bytes = new Uint8Array(await data.arrayBuffer())
    if (bytes.length < 1500 || bytes.length > 10000000) throw Error('Unexpected size')
    writeFileSync(file + '.tmp', bytes)
    renameSync(file + '.tmp', file)
  }
  manifest[name] = './' + file
  writeFileSync('audio/eleven.json', JSON.stringify(manifest, null, 2))
  console.log(name, 'saved')
}
const items = Object.keys(scores)
async function worker() {
  while (items.length) {
    const name = items.shift()
    try {
      await generate(name)
    } catch (e) {
      console.error(name, e.message, e.cause?.code || '')
      process.exitCode = 1
      return
    }
  }
}
await Promise.all([worker(), worker()])
