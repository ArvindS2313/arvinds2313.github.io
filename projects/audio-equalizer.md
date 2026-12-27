# Audio Equalizer

My first analog electrical project! I (attempted to) made an [audio equalizer](https://www.sonos.com/en-us/blog/what-is-eq) on a (half-working) breadboard for our ECE 2k7 final project. Sigh. We faced *so many stupid breadboarding issues*.

We used three filters: low pass (cutoff 320Hz), mid-pass (cutoffs of 320Hz and 3200Hz), and high pass (cutoff 3200Hz). To prevent issues down the road, we utilized op-amp buffers over each filter. Then we had individual filter volume controls implemented as negative feedback op-amp circuits, followed by a summing amplifier combining the three signals. Lastly, a power amplifier to prop the output to a 8-ohm speaker. 

Sadly, due to breadboard issues, we had a correct circuit but the speaker output didn't end up working. I may or may not redo this project on my own since I'm quite upset over this.

Here was our circuit:
<br>
<img src="../imgs/audio-equalizer-circuit.jpeg" alt="Audio equalizer circuit" width="400" height="395">

[Note to self: don't use that many op-amps next time...]