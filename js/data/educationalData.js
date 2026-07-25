/* ==========================================================================
   AURA Educational Hub Data
   ========================================================================== */

export const EDUCATIONAL_DATA = {
  BRAIN_CHEMISTRY: {
    title: 'The Neuroscience of Addiction & Dopamine',
    description: 'Addiction is a chronic, treatable brain condition—not a moral failure. Understanding dopamine dynamics reduces shame and accelerates healing.',
    concepts: [
      {
        topic: 'Dopamine Baseline & Spikes',
        summary: 'Substances trigger massive artificial surges of dopamine (10x natural rewards). Over time, the brain downregulates dopamine receptors to protect itself, causing feelings of emptiness during early recovery.',
        takeaway: 'Your brain is actively rebuilding its natural dopamine receptor pathways. Every clean day restores natural joy.'
      },
      {
        topic: 'The Prefrontal Cortex & Willpower',
        summary: 'Under severe craving stress, the amygdala (survival brain) overrides the prefrontal cortex (executive planning brain), making traditional willpower insufficient.',
        takeaway: 'Zero-typing, pre-planned emergency scripts bypass cognitive overload so you do not rely on raw willpower alone.'
      },
      {
        topic: 'Urge Surfing Mechanics',
        summary: 'Cravings follow a bell curve: they rise, peak at around 10-15 minutes, and naturally subside if not fed.',
        takeaway: 'You do not need to fight the craving—simply ride the wave for 15 minutes.'
      }
    ]
  },

  WITHDRAWAL_TIMELINES: [
    {
      substance: 'Alcohol',
      icon: '🍷',
      stages: [
        { time: '6 - 12 Hours', symptoms: 'Anxiety, mild tremors, sweating, insomnia, nausea.' },
        { time: '12 - 48 Hours', symptoms: 'Heightened heart rate, blood pressure spikes, intense cravings.' },
        { time: '48 - 72 Hours', symptoms: 'Risk of Delirium Tremens (DTs) in heavy users. Medical supervision strongly advised.' },
        { time: 'Day 5+', symptoms: 'Physical symptoms ease; neuro-plastic healing begins.' }
      ]
    },
    {
      substance: 'Opioids / Pain Medication',
      icon: '💊',
      stages: [
        { time: '8 - 24 Hours', symptoms: 'Muscle aches, watery eyes, restlessness, severe anxiety.' },
        { time: 'Day 1 - 3', symptoms: 'Peak discomfort: abdominal cramps, chills, nausea, sleeplessness.' },
        { time: 'Day 4 - 7', symptoms: 'Physical pains decrease; fatigue and psychological cravings remain.' },
        { time: 'Week 2+', symptoms: 'PAWS (Post-Acute Withdrawal Symptoms) manageability with therapy.' }
      ]
    },
    {
      substance: 'Nicotine',
      icon: '💨',
      stages: [
        { time: '2 - 4 Hours', symptoms: 'Irritability, hunger, intense mental craving.' },
        { time: 'Day 1 - 3', symptoms: 'Peak nicotine elimination. Brain begins receptor resetting.' },
        { time: 'Week 1 - 2', symptoms: 'Physical cravings drop by 80%. Brain circulation improves.' },
        { time: 'Month 1+', symptoms: 'Dopamine baseline stabilizes.' }
      ]
    }
  ],

  MYTHS_AND_FACTS: [
    {
      myth: 'Relapse means complete failure and starting over from scratch.',
      fact: 'Relapse is a symptom of a chronic health condition, not a reset button. Brain healing gained during past clean days remains intact.'
    },
    {
      myth: 'Caregivers should use tough love to force immediate recovery.',
      fact: 'Empathetic, non-judgmental support and positive reinforcement (CRAFT approach) are proven to be far more effective than shame or isolation.'
    },
    {
      myth: 'Cravings will last forever unless satisfied.',
      fact: 'Cravings are neuro-chemical surges that naturally peak and dissipate within 15 minutes.'
    }
  ]
};
