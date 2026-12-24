## How a phone makes a tone

**The short version:** Early mobiles played a tune by switching a buzzer on and off at the right speeds, one note at a time. Then came synthesizer chips that could play up to 40 notes at once, and after them short recordings of the actual song. The data grew from a line of text that fitted in one message to tens of thousands of bytes, and the clip stayed at about 30 seconds.

### How did old mobile phones play tunes?

With a buzzer, driven by a pulse that switches on and off. In the magnetic kind, current runs through a coil and pulls a thin metal disk toward it. When the current stops, the disk springs back. In the piezo kind, a voltage bends a ceramic disk directly.[^nok-buzzer] Do either a few hundred times a second and the air hears a note. Change the rate and the note changes.

The usual drive signal is a square wave, which is simply on, off, on, off.[^nok-buzzer] That needs no recording and hardly any memory, only a list of how fast to switch and for how long. It is also why old ringtones have that hard, reedy edge.

A buzzer has favorites. Each has a resonant frequency at which it vibrates most readily and sounds loudest.[^nok-buzzer] Melodies move around, so some notes in a tune came out louder than others, whatever the composer had in mind. Household telephones reached electronic ringing by [another route](/bell/).

### What is the difference between monophonic, polyphonic and master tones?

A monophonic ringtone plays one note at a time, a polyphonic one plays several, and a master tone is a clip of a real recording.[^nok-hakanen][^nok-tedium][^nok-rcr]

| Type | What is sent to the phone | What makes the sound |
|---|---|---|
| Monophonic | A short list of notes | A buzzer or simple tone generator |
| Polyphonic | A score in a MIDI-style format | A synthesizer in the phone |
| Master tone, or truetone | Compressed audio | A decoder and a small speaker |

The first two are instructions, so the same file could sound different on two phones. The third is the record itself. That distinction mattered a great deal to [who got paid](/money/).

### What was RTTTL, and how did a ringtone fit in a text message?

RTTTL, the RingTone Text Transfer Language, was a way to write a ringtone as plain text, and the main format for passing tunes around for Nokia phones.[^nok-rtttl] A tone has three parts separated by colons: a name of up to 10 characters, some default settings, and the notes.

The specification is strict and rather charming. If the author doesn't say otherwise, every note is a quarter note in octave 6 at 63 beats a minute. Durations run from a whole note to a thirty-second. Only four octaves exist, numbered 4 to 7, and on the Nokia 61xx phones the lowest note was the A at 440 Hz, the one orchestras tune to.[^nok-rtttl] Bass parts were not catered for.

Because a tone was text, people could read it, retype it and post it online. The phone wanted something tighter. A single text message carries 140 bytes of binary data, seven of which go on the header when it has a job like this to do.[^nok-nowsms] That leaves 133 bytes for the hit of the summer. Longer tunes were split across several messages.[^nok-nowsms]

By 2000 the standards body for mobile networks was being asked to make this sort of thing official. In March of that year Nokia put a proposal to a meeting in Madrid for what became Enhanced Messaging. It let people drop sounds into a text.[^nok-ems]

Ten sounds were built into the phone, so that the message only had to carry a number from 0 to 9. The list includes Chimes high, Ding, Drum, Claps, FanFar and TaDa.[^nok-ems] Anyone with higher ambitions could write a melody in a format called iMelody, in 128 bytes or fewer.[^nok-ems] What sellers charged for [a few hundred bytes](/boom/) is another matter.

### How did phones learn to play chords?

They were given synthesizers. Instead of buzzing, the phone read a small score and performed it with instruments stored on board. A paper from Hitotsubashi University names Yamaha, Rohm and Qualcomm as the main makers of these chips, and describes a race it calls the chord war. Early handsets managed two or three notes together and later ones reached 40.[^nok-hitotsubashi]

The race is visible in repair manuals. LG's G5300 used Yamaha's MA-2, which could sound up to 16 voices.[^nok-ma2] LG's L1100 used the YMU762, with up to 40 simultaneous tones.[^nok-ma3] Both mixed two methods: FM synthesis, which builds a sound by calculation, and wavetable, which starts from a stored sample.[^nok-ma2][^nok-ma3]

In Japan two file formats dominated, both simplified relatives of MIDI. One was Compact MIDI, from a company called Faith, and the other was Yamaha's SMAF.[^nok-hitotsubashi] The files held pitch, volume and length, and were far smaller than audio.

Nokia went without the chip. It licensed a software synthesizer from Beatnik, the company run by the pop musician Thomas Dolby, which had first been written as a plugin for websites. Rival makers were paying for hardware, and software was cheaper.[^nok-tedium] The first Nokia phone to get polyphony was the 3510, in 2002.[^nok-hakanen] What it did to [the Nokia tune](/nokia/) is told elsewhere.

That left a gap between cheap phones and expensive ones. A tune made for 24 voices is in trouble on a phone with four, and if the phone chooses what to drop, it may drop the melody.

The fix was Scalable Polyphony MIDI, whose specification is dated December 2001. It came from two trade bodies, the MIDI Manufacturers Association and the Association of Music Electronics Industry. The composer ranks the channels in order of importance and the file says how many notes each needs. A cheap phone then plays the top of the list and leaves the rest.[^nok-spmidi][^nok-sweetwater] A version was drawn up for third-generation mobile networks.[^nok-spmidi] It amounts to writing one arrangement for a full band that still works when only the singer turns up.

### When did ringtones become real recordings?

In Japan, on December 5, 2002, when the operator KDDI launched Chaku-Uta on its au phones.[^nok-kddi2006] KDDI described it as the industry's first service of the kind.[^nok-kddi2002] It worked on two handsets to begin with, with about 300 songs planned, at 84 or 105 yen each plus the cost of the data.[^nok-kddi2002]

The clips ran 15 to 30 seconds and were usually the chorus. They were MP3s squeezed to 24 kilobits per second, for a file of 45 to 90 kilobytes.[^nok-ktai] It was a tiny file, but it had the singer in it.

Set against the old way, 90 kilobytes would fill more than 600 text messages. Real songs had to wait for faster networks, and KDDI credited its third-generation one.[^nok-kddi2006] Downloads passed 100 million in July 2004 and 300 million in January 2006.[^nok-kddi2006]

### Why are ringtones 30 seconds long?

Mostly because nobody's phone rings for much longer than that. No single rule sets the figure, but several limits land near it.

The network is one. In the GSM and 3G standards, the timer that forwards an unanswered call can be set between 5 and 30 seconds, in steps of five, with the operator choosing the default.[^nok-timer] If the call goes to voicemail at 30 seconds, second 31 of the ringtone has no audience.

The trade settled in the same place. A 2006 report on American licensing described master tones as snippets of 10 to 30 seconds.[^nok-rcr] Apple's current instructions for making an iPhone ringtone cap it at 30 seconds, and GarageBand will trim anything longer.[^nok-apple30] An older GarageBand for the Mac allowed 40.[^nok-apple40] People who have made a 40-second ringtone have mostly never heard the end of it.

### What pitch is easiest to hear?

Somewhere around 3,500 to 4,000 Hz. The ear canal is a tube about 2.4 centimeters long, closed at one end, and it resonates there.[^nok-hyper] The top octave of an RTTTL ringtone sits right on it: its A is 3,520 Hz.[^nok-rtttl] The shrillness of old phones was well aimed.

Real rooms are noisier, and real ears get older. In a 1970 paper Richard Hunt measured the background noise where telephones lived and worked out what sort of ring would cut through it. His answer was several tones at once, spread between 500 and 4,500 Hz, which could be both noticed and tolerated.[^nok-hunt]

High beeps fail many older people. Japanese researchers recorded the signals of home appliances from eight manufacturers, and reported in 1999 that elderly listeners could not hear many of them. They recommended lower notes.[^nok-kurakata] The reverse case, a tone that only the young can hear, has [its own history](/public/).

### How does a phone vibrate?

A small motor spins a weight that is mounted off-center, and the whole phone shakes with it.[^nok-haptic] The trick is older than the mobile phone. Sholly Kagan of Bell & Howell applied for a patent on a vibrating pager in October 1968, with an eccentric weight on a motor shaft, so that "only the user feels the vibration."[^nok-kagan]

A design journal at Brigham Young University names Motorola as the first company to do it.[^nok-haptic] Its own patent for a silent pager was filed in August 1974, nearly six years after Kagan's.[^nok-feder] A patent is not a product, so Motorola may still have been first into a pocket.

The arrangement had problems. A 1987 Motorola filing complained that the weight wore out the motor's bearings, that a dropped pager could bend the shaft, and that the motor soaked up some of the shake before it reached the wearer.[^nok-selinko] Newer phones may use a linear actuator, which drives a magnet back and forth much as a loudspeaker does, or a piezo element that flexes.[^nok-haptic]

Kagan preferred a slow throb of about five cycles a second.[^nok-kagan] Skin turns out to be most sensitive to vibration near 250 Hz, and less so on either side.[^nok-skin] That is a low note as well as a buzz, which is why a silent phone on a wooden table isn't.
