import type { Unit } from '../types';

export const g9Biology: Unit = {
  id: 'g9-bio-nervous-system',
  grade: 9,
  subject: 'biology',
  title: 'The Nervous System',
  summary: 'How the nervous system is organised, the neurone and the nerve message, reflexes, the brain, and the effects of drugs.',
  lessons: [
    {
      id: 'organisation',
      title: 'Organisation of the Nervous System',
      rules: [
        {
          title: 'Two parts',
          points: ['The *central nervous system (CNS)*: the *brain* (protected by the skull) and the *spinal cord* (protected by the vertebral column).', 'The *peripheral nervous system*: the *nerves* that link the CNS to all the organs.'],
        },
        {
          title: 'The pathway of a voluntary action',
          points: ['*Receptor* (sense organ) → *sensory nerve* → *nerve centre* (brain) → *motor nerve* → *effector* (muscle).', 'Sensory nerves carry messages *to* the CNS; motor nerves carry orders *from* the CNS.'],
          examples: ['The eye sees a ball (receptor) → the brain decides → the leg muscles kick (effector).'],
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Central or peripheral nervous system?', groups: ['Central', 'Peripheral'], items: [['Brain', 0], ['Spinal cord', 0], ['Optic nerve', 1], ['Sciatic nerve (leg)', 1]] },
        { type: 'order', prompt: 'Put the parts of a voluntary action in order.', items: ['Receptor', 'Sensory nerve', 'Brain', 'Motor nerve', 'Effector (muscle)'] },
        { type: 'mcq', prompt: 'What protects the spinal cord?', options: ['The skull', 'The vertebral column', 'The rib cage', 'The skin only'], answer: 1 },
        { type: 'match', prompt: 'Match each part with its role.', pairs: [['Receptor', 'Detects a stimulus'], ['Sensory nerve', 'Carries the message to the CNS'], ['Motor nerve', 'Carries the order to the muscle'], ['Effector', 'Carries out the response']] },
        { type: 'tf', prompt: 'Motor nerves carry messages from the sense organs to the brain.', answer: false, explain: 'That is the job of sensory nerves.' },
      ],
    },
    {
      id: 'neurone',
      title: 'The Neurone and the Nerve Message',
      rules: [
        {
          title: 'Structure of a neurone',
          points: ['The *neurone* (nerve cell) is the basic unit of the nervous system.', '*Cell body* with the nucleus · *dendrites* (short branches that receive messages) · *axon* (long fibre that carries the message away) · *axon terminals*.', 'Many axons are covered by a *myelin sheath* that speeds up the message.'],
        },
        {
          title: 'The nerve message',
          points: ['The message travels as an *electrical signal* along the axon, in one direction: dendrites → cell body → axon → terminals.', 'Between two neurones there is a tiny gap, the *synapse*; the message crosses it by means of *chemical substances* (neurotransmitters).'],
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of the neurone.', figure: 'neuron', labels: ['Dendrite', 'Cell body', 'Axon', 'Axon terminals'], extra: ['Synapse', 'Alveolus'] },
        { type: 'order', prompt: 'In what order does the message pass through a neurone?', items: ['Dendrites', 'Cell body', 'Axon', 'Axon terminals'] },
        { type: 'mcq', prompt: 'The gap between two neurones is called a…', options: ['nucleus', 'synapse', 'myelin', 'nerve'], answer: 1 },
        { type: 'mcq', prompt: 'The message crosses the synapse thanks to…', options: ['blood cells', 'chemical substances (neurotransmitters)', 'air', 'bones'], answer: 1 },
        { type: 'tf', prompt: 'The myelin sheath speeds up the nerve message.', answer: true },
        { type: 'fill', prompt: 'A nerve cell is called a ___.', answers: ['neurone', 'neuron'] },
      ],
    },
    {
      id: 'reflexes',
      title: 'Reflex Actions',
      rules: [
        {
          title: 'What is a reflex?',
          points: ['A *reflex* is a *rapid, automatic and involuntary* response to a stimulus.', 'It protects the body: pulling your hand away from a hot plate, blinking, the knee-jerk.'],
        },
        {
          title: 'The reflex arc',
          points: ['Receptor → sensory neurone → *spinal cord* (nerve centre) → motor neurone → effector.', 'The *brain is not needed* to produce the response, so it is very fast. The brain is informed *afterwards* (you feel the pain later).'],
          tip: 'Voluntary actions are decided by the *brain*; reflexes are usually controlled by the *spinal cord*.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Reflex or voluntary action?', groups: ['Reflex', 'Voluntary'], items: [['Blinking when dust comes near the eye', 0], ['Writing your name', 1], ['Pulling the hand from a hot pan', 0], ['Kicking a ball', 1], ['Knee-jerk when tapped', 0], ['Answering a question', 1]] },
        { type: 'mcq', prompt: 'The nerve centre of the withdrawal reflex is the…', options: ['brain', 'spinal cord', 'heart', 'skin'], answer: 1 },
        { type: 'tf', prompt: 'A reflex is slower than a voluntary action.', answer: false, explain: 'It is faster, because the message does not need to go to the brain first.' },
        { type: 'order', prompt: 'Put the reflex arc in order.', items: ['Receptor in the skin', 'Sensory neurone', 'Spinal cord', 'Motor neurone', 'Arm muscle'] },
        { type: 'mcq', prompt: 'Why are reflexes useful?', options: ['They help us learn', 'They protect the body quickly', 'They replace the brain', 'They make muscles stronger'], answer: 1 },
      ],
    },
    {
      id: 'brain',
      title: 'The Brain',
      rules: [
        {
          title: 'Main parts',
          points: ['*Cerebrum*: thinking, memory, language, voluntary movements, and the senses.', '*Cerebellum*: *balance* and coordination of movements.', '*Brain stem (medulla)*: vital automatic functions such as *breathing* and *heartbeat*.'],
        },
        {
          title: 'Specialised areas',
          points: ['The *cortex* has areas specialised in sight, hearing, touch, speech and movement.', 'The *left* side of the brain controls the *right* side of the body, and the other way round.'],
          tip: 'Sleep (8–10 hours for teenagers) helps the brain to rest and to store what you have learnt.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each part of the brain with its role.', pairs: [['Cerebrum', 'Thinking and memory'], ['Cerebellum', 'Balance and coordination'], ['Brain stem', 'Breathing and heartbeat']] },
        { type: 'mcq', prompt: 'A person who has trouble keeping balance may have a problem in the…', options: ['cerebellum', 'stomach', 'spinal cord only', 'lungs'], answer: 0 },
        { type: 'mcq', prompt: 'An injury to the left side of the brain may affect…', options: ['the left arm', 'the right arm', 'both arms equally', 'neither arm'], answer: 1 },
        { type: 'tf', prompt: 'The brain is protected by the skull.', answer: true },
        { type: 'mcq', prompt: 'Which part controls breathing automatically?', options: ['Cerebrum', 'Cerebellum', 'Brain stem', 'Retina'], answer: 2 },
      ],
    },
    {
      id: 'health',
      title: 'Drugs and the Health of the Nervous System',
      rules: [
        {
          title: 'Harmful substances',
          points: ['*Alcohol* slows down reflexes and affects judgement and balance (dangerous when driving).', '*Nicotine* (tobacco) and *drugs* act on the synapses and cause *addiction* (dependence).', 'Too much caffeine or screens at night disturbs sleep and concentration.'],
        },
        {
          title: 'Protecting the nervous system',
          points: ['Enough *sleep*, a balanced diet, physical activity.', 'Wearing a *helmet* and a *seat belt* protects the brain and spinal cord from injuries.', 'Saying no to drugs, alcohol and smoking.'],
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Good or harmful for the nervous system?', groups: ['Good', 'Harmful'], items: [['Sleeping 9 hours', 0], ['Smoking', 1], ['Wearing a helmet on a bike', 0], ['Drinking alcohol before driving', 1], ['Regular exercise', 0], ['Using drugs', 1]] },
        { type: 'mcq', prompt: 'Why is driving after drinking alcohol dangerous?', options: ['Alcohol makes reflexes faster', 'Alcohol slows reflexes and reduces attention', 'Alcohol improves eyesight', 'It is not dangerous'], answer: 1 },
        { type: 'fill', prompt: 'When a person cannot stop using a substance, this is called ___ (or dependence).', answers: ['addiction'] },
        { type: 'tf', prompt: 'Nicotine acts on the synapses.', answer: true },
        { type: 'mcq', prompt: 'Which protects the brain during a road accident?', options: ['A helmet', 'Sunglasses', 'A phone', 'Loud music'], answer: 0 },
      ],
    },
  ],
};
