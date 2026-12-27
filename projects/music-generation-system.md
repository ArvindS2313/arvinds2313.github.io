# Music Generation System

Code: https://github.com/ArvindS2313/ai-music-research 

This was made when I was in high school and was my first exposure to research. While, today, I longer find interest in pure AI related projects, I credit this experience to shaping my desire for research & ultimately inspiring me down the graduate school path.

I designed an AI system that, given a set of input parameters (ratings), would generate a short (3-5 mins) pop song, with an intro, close, and variable number of verses and choruses (purely instrumental, no lyrics). Classic approaches to this would be, naturally, neural networks. I did use them, but I also utilized another architecture called a knowledge-based system (routine planning), which uses predefined rules to govern direction. Practically, that meant initially using a neural net to generate a chord progression, then using a KB approach to "fix" the chords and add a semi-random melody.

In the end, our songs contained a chord progression, melody, bass line, and (optionally) percussion. For human feedback, I showed the songs to my high school's music theory class for them to listen & review. Surprisingly (rather, unsurprisingly now), they did not think very highly of the music and gave thoughtful feedback; the most common was the chord progressions change too quickly and there's a lack of "progression" from one idea to another.

I never had the time to improve upon the system (and since my interests have changed, I don't see myself returning). But I do believe I learned quite a bit, especially for a high school project. Thanks to Richard Fox from NKU for supporting me. 

If you want to hear some of the music, here ya' go.

### Low Step
<audio controls src="../audio/low-step.mp3">
  Your browser does not support the audio element.
</audio>

### More Accidentals
<audio controls src="../audio/more-accidentals.mp3">
  Your browser does not support the audio element.
</audio>

### Simple Chords
<audio controls src="../audio/simple-chords.mp3">
  Your browser does not support the audio element.
</audio>

### Simple Rhythm
<audio controls src="../audio/simple-rhythm.mp3">
  Your browser does not support the audio element.
</audio>

<br>
<br>

Also, read my [research paper](../other/Shyam%20WESEF%20Research%20Paper%2024-25.pdf) if you're that bored and want to learn more about the architecture.