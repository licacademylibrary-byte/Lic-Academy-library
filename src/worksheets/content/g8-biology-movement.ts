import type { Unit } from '../types';

export const g8BiologyMovement: Unit = {
  id: 'g8-bio-movement',
  grade: 8,
  subject: 'biology',
  title: 'Skeleton, Joints and Muscles',
  summary: 'The skeleton and its roles, the structure of bone, types of joints, how antagonistic muscles move the body, and posture and health.',
  lessons: [
    {
      id: 'skeleton',
      title: 'The Skeleton and Its Roles',
      rules: [
        {
          title: 'Parts of the skeleton',
          points: [
            'An adult skeleton has *206 bones* (a newborn baby has about 300; some join together as it grows).',
            '*Skull*: protects the brain. *Rib cage* (ribs + sternum): protects the heart and lungs.',
            '*Vertebral column* (backbone): 33 vertebrae; supports the body and protects the *spinal cord*.',
            '*Limbs*: arm (*humerus*, *radius*, *ulna*), leg (*femur* – the longest bone –, *tibia*, *fibula*), attached by the shoulder and hip girdles.',
          ],
        },
        {
          title: 'Roles of the skeleton',
          points: ['*Support*: gives the body its shape.', '*Protection* of delicate organs.', '*Movement*: muscles pull on bones.', '*Making blood cells* in the bone marrow, and *storing minerals* (calcium, phosphorus).'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'How many bones are there in an adult human skeleton?', answer: 206 },
        { type: 'match', prompt: 'Match each part of the skeleton with the organ it protects.', pairs: [['Skull', 'Brain'], ['Rib cage', 'Heart and lungs'], ['Vertebral column', 'Spinal cord']] },
        { type: 'mcq', prompt: 'Which is the longest bone in the body?', options: ['Humerus', 'Femur', 'Tibia', 'Ulna'], answer: 1 },
        { type: 'sort', prompt: 'Arm bone or leg bone?', groups: ['Arm', 'Leg'], items: [['Humerus', 0], ['Femur', 1], ['Radius', 0], ['Tibia', 1], ['Ulna', 0], ['Fibula', 1]] },
        { type: 'tf', prompt: 'One role of the skeleton is to make blood cells.', answer: true, explain: 'Blood cells are made in the red bone marrow.' },
        { type: 'fill', prompt: 'The backbone, made of vertebrae, is also called the vertebral ___.', answers: ['column'] },
      ],
    },
    {
      id: 'bones',
      title: 'Bones: a Living Tissue',
      rules: [
        {
          title: 'Structure of a long bone',
          points: ['*Compact bone*: hard and dense, on the outside of the shaft.', '*Spongy bone*: light, full of small spaces, at the ends of the bone; contains *red marrow* that makes blood cells.', '*Bone marrow* fills the central cavity; *cartilage* covers the ends at the joints.'],
        },
        {
          title: 'What bone is made of',
          points: ['*Mineral salts* (mainly *calcium phosphate*) make bone *hard*.', '*Proteins* (collagen) make bone slightly *flexible* so it does not break easily.', 'Bone is *living*: it has cells, blood vessels and nerves, so a broken bone can *heal*.'],
          examples: ['A bone soaked in vinegar loses its minerals → it becomes *soft and bendy*.', 'A bone heated strongly loses its proteins → it becomes *brittle* and crumbles.'],
          tip: 'Children need *calcium* and *vitamin D* to build strong bones; vitamin D helps the body absorb calcium.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A chicken bone is left in vinegar for a week and becomes bendy. What did the vinegar remove?', options: ['Proteins', 'Mineral salts (calcium)', 'Bone marrow', 'Water'], answer: 1, explain: 'Vinegar dissolves the mineral salts, which make bone hard; the flexible proteins remain.' },
        { type: 'match', prompt: 'Match each part of a long bone with its description.', pairs: [['Compact bone', 'Hard, dense outer layer'], ['Spongy bone', 'Light bone with small spaces'], ['Red marrow', 'Makes blood cells'], ['Cartilage', 'Smooth layer covering the ends']] },
        { type: 'tf', prompt: 'Bone is a dead material like stone.', answer: false, explain: 'Bone has living cells, blood vessels and nerves; that is why a fracture can heal.' },
        { type: 'mcq', prompt: 'Which vitamin helps the body absorb calcium?', options: ['Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin K'], answer: 2 },
        { type: 'sort', prompt: 'What gives bone each property?', groups: ['Mineral salts', 'Proteins'], items: [['Hardness', 0], ['Some flexibility', 1], ['Contains calcium phosphate', 0], ['Collagen fibres', 1]] },
        { type: 'fill', prompt: 'A bone that has been heated strongly loses its proteins and becomes ___.', answers: ['brittle', 'fragile'] },
      ],
    },
    {
      id: 'joints',
      title: 'Joints',
      rules: [
        {
          title: 'Types of joints',
          points: ['A *joint* is where two or more bones meet.', '*Fixed* (immovable) joints: the bones of the *skull*.', '*Slightly movable* joints: between the *vertebrae*.', '*Freely movable* (synovial) joints: elbow, knee, shoulder, hip.'],
        },
        {
          title: 'Movable joints',
          points: ['*Hinge joint* (elbow, knee, fingers): moves in *one plane*, like a door.', '*Ball-and-socket joint* (shoulder, hip): moves in *all directions* and can rotate.'],
        },
        {
          title: 'Inside a movable joint',
          points: ['*Cartilage* covers the bone ends: smooth, reduces *friction* and absorbs shocks.', '*Synovial fluid* *lubricates* the joint.', '*Ligaments*: strong bands that hold the *bones together*.'],
          tip: '*Ligaments* join *bone to bone*; *tendons* join *muscle to bone*.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Which type of joint is it?', groups: ['Hinge', 'Ball-and-socket', 'Fixed'], items: [['Elbow', 0], ['Shoulder', 1], ['Bones of the skull', 2], ['Knee', 0], ['Hip', 1]] },
        { type: 'match', prompt: 'Match each part of a joint with its role.', pairs: [['Cartilage', 'Reduces friction between bones'], ['Synovial fluid', 'Lubricates the joint'], ['Ligament', 'Holds bones together']] },
        { type: 'mcq', prompt: 'Which joint lets the arm move in a full circle?', options: ['Elbow', 'Knee', 'Shoulder', 'Finger joint'], answer: 2 },
        { type: 'tf', prompt: 'Ligaments attach muscles to bones.', answer: false, explain: 'Ligaments join bone to bone; tendons attach muscles to bones.' },
        { type: 'fill', prompt: 'The joints between the vertebrae are ___ movable.', answers: ['slightly'] },
        { type: 'mcq', prompt: 'The knee is called a hinge joint because it…', options: ['moves in all directions', 'moves in one plane, like a door', 'cannot move at all', 'has no cartilage'], answer: 1 },
      ],
    },
    {
      id: 'muscles',
      title: 'Muscles and Movement',
      rules: [
        {
          title: 'How muscles work',
          points: ['Skeletal muscles are attached to bones by *tendons*.', 'A muscle can only *pull*, never push: when it *contracts* it becomes *shorter and thicker* and pulls the bone.', 'When it *relaxes*, it becomes longer and thinner again.'],
        },
        {
          title: 'Antagonistic muscles',
          points: ['Muscles work in *pairs* that pull in opposite directions: *antagonistic muscles*.', 'To *bend* the arm, the *biceps contracts* and the *triceps relaxes*.', 'To *straighten* the arm, the *triceps contracts* and the *biceps relaxes*.'],
          figure: 'g8-bio-arm-muscles',
          examples: ['Thigh: the quadriceps (front) straightens the knee; the hamstrings (back) bend it.'],
        },
        {
          title: 'Movement needs energy',
          points: ['Muscle cells need *oxygen* and *glucose* for respiration to release energy.', 'Movement also needs a *nerve message* from the brain or spinal cord telling the muscle to contract.'],
          tip: 'Not all muscles move bones: the *heart* muscle and the muscles of the stomach and intestine work on their own.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of the arm.', figure: 'g8-bio-arm-muscles', labels: ['Biceps', 'Triceps', 'Humerus', 'Elbow joint'], extra: ['Femur', 'Tibia'] },
        { type: 'mcq', prompt: 'In the figure, the arm bends. Which muscle contracts?', figure: 'g8-bio-arm-muscles', options: ['Muscle 1 (biceps)', 'Muscle 2 (triceps)', 'Both at the same time', 'Neither'], answer: 0 },
        { type: 'sort', prompt: 'Bending or straightening the arm?', groups: ['Bending the arm', 'Straightening the arm'], items: [['Biceps contracts', 0], ['Triceps relaxes', 0], ['Triceps contracts', 1], ['Biceps relaxes', 1]] },
        { type: 'tf', prompt: 'A muscle can push a bone as well as pull it.', answer: false, explain: 'Muscles can only pull. That is why they work in antagonistic pairs.' },
        { type: 'fill', prompt: 'Muscles are attached to bones by ___.', answers: ['tendons', 'tendon'] },
        { type: 'mcq', prompt: 'When a muscle contracts it becomes…', options: ['longer and thinner', 'shorter and thicker', 'softer and longer', 'harder and longer'], answer: 1 },
        { type: 'order', prompt: 'Put the steps of lifting a cup in order.', items: ['The brain sends a nerve message', 'The biceps contracts', 'The tendon pulls on the forearm bone', 'The forearm moves up at the elbow'] },
      ],
    },
    {
      id: 'posture-health',
      title: 'Posture and Health',
      rules: [
        {
          title: 'Good posture',
          points: ['Sit with your *back straight* and supported, feet flat on the floor, the screen at eye level.', 'Carry a school bag on *both shoulders*; it should weigh no more than about *10–15 %* of your body mass.', 'Lift heavy objects by *bending the knees*, keeping the back straight.', 'Bad posture over years can cause *back pain* and a curved spine (e.g. *scoliosis* is a sideways curve).'],
          examples: ['Karim has a mass of 40 kg: his bag should weigh at most about 40 × 0.15 = *6 kg*.'],
        },
        {
          title: 'Injuries',
          points: ['*Fracture*: a broken bone; it is held still with a *plaster cast* while it heals.', '*Sprain*: a ligament is stretched or torn (often the ankle).', '*Dislocation*: a bone comes out of its joint.', '*Cramp*: a muscle contracts suddenly and painfully and does not relax.'],
        },
        {
          title: 'Healthy bones and muscles',
          points: ['*Regular exercise* strengthens bones and muscles; *warm up* before sport.', 'Eat foods rich in *calcium* (milk, labneh, cheese) and *proteins*; get some *sunlight* for vitamin D.', 'Avoid smoking; with age, bones can become fragile (*osteoporosis*).'],
          tip: 'If you think a bone is broken, *do not move* the injured limb; keep it still and get medical help.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each injury with its description.', pairs: [['Fracture', 'A broken bone'], ['Sprain', 'A stretched or torn ligament'], ['Dislocation', 'A bone out of its joint'], ['Cramp', 'A sudden painful contraction']] },
        { type: 'num', prompt: 'Lina has a mass of 50 kg. Her school bag should be at most 10 % of her mass. What is the maximum mass of her bag?', answer: 5, unit: 'kg', explain: '10 % of 50 kg = 50 × 0.10 = 5 kg.' },
        { type: 'sort', prompt: 'Good or bad for the back and bones?', groups: ['Good', 'Bad'], items: [['Carrying the bag on both shoulders', 0], ['Lifting a box with straight legs and a bent back', 1], ['Drinking milk', 0], ['Slouching for hours in front of a screen', 1], ['Regular exercise', 0], ['Smoking', 1]] },
        { type: 'mcq', prompt: 'What is the safest way to lift a heavy box from the floor?', options: ['Bend your back and keep your legs straight', 'Bend your knees and keep your back straight', 'Twist your body quickly', 'Lift it with one hand above your head'], answer: 1 },
        { type: 'tf', prompt: 'Warming up before sport helps prevent muscle and joint injuries.', answer: true },
        { type: 'fill', prompt: 'A stretched or torn ligament, often in the ankle, is called a ___.', answers: ['sprain'] },
      ],
    },
  ],
};
