// Prompt | correct answer | distractors (or # for numeric input) | explanation
const content={
  'Programming & DSA':[
    'What is the worst-case search time for binary search on a sorted array?|O(log n)|O(n)|O(1)|O(n²)|Every comparison eliminates about half the remaining candidates.',
    'Push 4, push 7, pop once, then push 9. What is on top?|9|#|A stack removes the latest item first. Popping 7 leaves 4, then 9 becomes the top.',
    'Which structure stores the frontier in ordinary breadth-first search?|Queue|Stack|Heap|Set alone|A FIFO queue visits vertices in order of discovery, one layer at a time.',
    'How many edges does a tree with 12 vertices have?|11|#|A connected acyclic graph with n vertices has n − 1 edges.',
    'What is the Python result of len(set([3, 3, 1, 4, 1]))?|3|#|A set stores distinct values. Here they are 3, 1 and 4.',
    'Which sort repeatedly combines two sorted halves?|Merge sort|Selection sort|Bubble sort|Insertion sort|Merge sort divides the input, recursively sorts each half and merges the results.',
    'How many times does the inner statement execute for i = 1 through 4 and j = 1 through i?|10|#|Add the four inner loop counts. 1 + 2 + 3 + 4 = 10.',
    'A hash table maps two distinct keys to one bucket. What is this called?|Collision|Overflow by definition|Recursion|Deadlock|A collision means two keys share a bucket. Chaining is one way to handle it.'
  ],
  'Engineering maths':[
    'Find the derivative of 3x² + 2x at x = 2.|14|#|The derivative is 6x + 2. Substituting 2 gives 14.',
    'What is the determinant of the matrix with rows [2, 3] and [1, 4]?|5|#|For a 2 × 2 matrix use ad − bc. Here 2 × 4 − 3 × 1 = 5.',
    'What is the integral of x from 0 to 4?|8|#|Evaluate x²/2 at the upper and lower limits. The difference is 8.',
    'Two fair coins are tossed. What is the probability of exactly one head, in percent?|50|#|HT and TH are two of the four equally likely outcomes.',
    'Which quantity is zero for two perpendicular nonzero vectors?|Dot product|Both lengths|Cross product magnitude|Sum of lengths|The dot product contains cos θ, which is zero at 90 degrees.',
    'What is the sum of the first 10 positive integers?|55|#|Use n(n + 1)/2 with n = 10.',
    'What is the magnitude of the complex number 3 + 4i?|5|#|The magnitude is √(3² + 4²) = 5.',
    'A square matrix has determinant zero. What follows?|It is singular|It is the identity|It must be diagonal|All entries are zero|A zero determinant means the matrix has no inverse.'
  ],
  'Electronics & EEE':[
    'An ideal 12 V source is connected across 6 Ω. Find the current in amperes.|2|#|Ohm’s law gives I = V/R = 12/6.',
    'Two 100 Ω resistors are in parallel. What is the equivalent resistance in ohms?|50|#|Identical parallel resistors share the current. The equivalent value is R/2.',
    'Which gate outputs 1 when its two inputs differ?|XOR|AND|NOR|XNOR|An exclusive OR gate outputs one for 01 and 10.',
    'How many distinct codes does an 8-bit ADC have?|256|#|Each bit doubles the number of codes, so there are 2⁸ = 256.',
    'A periodic signal has a period of 2 ms. Find its frequency in Hz.|500|#|Frequency is 1/T. Convert 2 ms to 0.002 seconds first.',
    'Which ideal component stores energy in an electric field?|Capacitor|Inductor|Resistor|Fuse|The energy in a capacitor is ½CV². An inductor stores energy in a magnetic field.',
    'What is the RC time constant in milliseconds for 1 kΩ and 10 μF?|10|#|RC = 1000 × 0.00001 s = 0.01 s, or 10 ms.',
    'Which device converts an analogue measurement into a digital code?|ADC|DAC|Rectifier|Oscillator|An analogue-to-digital converter samples and quantizes the signal.'
  ],
  'DBMS & operating systems':[
    'Which SQL clause filters groups after aggregation?|HAVING|WHERE|ORDER BY|DISTINCT|HAVING applies conditions to groups. WHERE filters input rows before grouping.',
    'Which property ensures a transaction either completes fully or rolls back?|Atomicity|Durability|Isolation|Indexing|Atomicity treats a set of operations as one indivisible change.',
    'A table has 12 rows. Three values in score are NULL. What does COUNT(score) return?|9|#|COUNT(column) ignores NULL values. COUNT(*) would count all 12 rows.',
    'Which scheduling algorithm typically uses a fixed time quantum?|Round robin|First come first served|Shortest job first|Nonpreemptive priority|Each ready process gets a turn for at most the quantum before rejoining the queue.',
    'Which SQL join keeps unmatched rows from the left table?|LEFT JOIN|INNER JOIN|CROSS JOIN|Only a self join|A left outer join fills columns from the missing right row with NULL.',
    'How many 4 KiB pages fit exactly in 64 KiB?|16|#|Both sizes use the same units, so divide 64 by 4.',
    'Which structure helps avoid concurrent updates to a critical section?|Mutex|Compiler|Page table|File extension|A mutex lets only one holder enter the protected section at a time.',
    'Two transactions read version 3. One commits version 4. Which check prevents the other from overwriting it?|Require stored version 3 before updating|Sort the records|Increase the page size|Rename the table|Optimistic concurrency control rejects the stale write. The help desk uses this rule.'
  ],
  'Mechanical engineering':[
    'A 20-tooth gear drives a 60-tooth gear at 900 rpm input. Find the output speed magnitude in rpm.|300|#|Speed is inversely proportional to tooth count. Multiply 900 by 20/60.',
    'A 10 N force acts perpendicular to a 0.5 m lever. Find the torque in N·m.|5|#|Torque magnitude is force times the perpendicular distance.',
    'Which process occurs at constant pressure?|Isobaric|Isochoric|Isothermal|Adiabatic|Isobaric means pressure stays constant.',
    'What is the ideal Carnot efficiency in percent between 600 K and 300 K?|50|#|Use 100 × (1 − cold/hot) with absolute temperatures.',
    'A 2 kg object moves at 3 m/s. Find its kinetic energy in joules.|9|#|Kinetic energy equals ½mv², giving 0.5 × 2 × 9.',
    'Which quantity is force per unit area?|Stress|Strain|Velocity|Momentum|Normal stress is the normal force divided by cross-sectional area.',
    'A machine delivers 80 W from 100 W input. What is its efficiency in percent?|80|#|Efficiency is useful output divided by input, multiplied by 100.',
    'Which transfer mechanism can carry heat across a vacuum?|Radiation|Conduction only|Forced convection|Natural convection|Electromagnetic radiation can transfer energy through a vacuum.'
  ],
  'Civil engineering':[
    'A rectangular slab measures 5 m × 4 m × 0.15 m. Find the volume in m³.|3|#|Multiply the plan area of 20 m² by the thickness of 0.15 m.',
    'Which survey instrument directly measures horizontal and vertical angles?|Theodolite|Measuring tape|Plumb bob|Level staff|A theodolite measures angles in the horizontal and vertical planes.',
    'A road rises 3 m over 60 m horizontally. Find the grade in percent.|5|#|Grade equals 100 times vertical rise divided by horizontal run.',
    'An ideal simply supported beam carries a 24 kN point load at midspan. Find the left reaction in kN, ignoring self-weight.|12|#|Symmetry and vertical force balance split the load equally.',
    'Which test estimates the workability of fresh concrete?|Slump test|Tensile test|Impact test|Hardness test|The measured drop of the fresh concrete sample indicates consistency.',
    'A benchmark is at 100 m. The backsight is 1.5 m and the foresight is 2 m. Find the new elevation in metres.|99.5|#|The instrument height is 101.5 m. Subtract the foresight of 2 m.',
    'A 20 mm rain event falls on a 50 m² roof. At full collection, how many litres fall on it?|1000|#|One millimetre on one square metre equals one litre. Multiply 20 by 50.',
    'Which material property describes resistance to fluid flow through a porous medium when it is low?|Permeability|Ductility|Elasticity|Brightness|Low permeability means that fluid passes through the material less readily.'
  ],
  'AI & data science':[
    'Find the median of 9, 3, 5, 1, 8.|5|#|Sort the values as 1, 3, 5, 8, 9. The middle one is 5.',
    'Which is a supervised learning task?|Predicting a price from labelled examples|Grouping unlabelled customers|Reducing dimensions with PCA|Finding frequent itemsets|Supervised models learn a mapping from inputs to known outputs.',
    'A classifier gives 18 true positives and 2 false positives. Find precision in percent.|90|#|Precision = TP/(TP + FP) = 18/20.',
    'What is the main purpose of a held-out test set?|Estimate generalization|Fit model weights|Increase the training sample count|Choose every hyperparameter|Keeping test data separate helps estimate performance on unseen examples.',
    'Apply min-max scaling to 30 when the minimum is 10 and the maximum is 50.|0.5|#|Subtract the minimum and divide by the range. (30 − 10)/(50 − 10) = 0.5.',
    'Which algorithm assigns observations to nearby centroids?|K-means|Linear regression|Merge sort|Binary search|K-means alternates between assigning points to centroids and updating the centroids.',
    'A model gets 45 of 60 labels correct. What is its accuracy in percent?|75|#|Accuracy is correct predictions divided by total predictions.',
    'Training error keeps falling while validation error rises. What might this signal?|Overfitting|Perfect generalization|A balanced dataset|A faster processor|The model may be fitting details that are specific to its training examples.'
  ],
  'Placement aptitude':[
    'A train covers 180 km in 3 hours. What is its average speed in km/h?|60|#|Divide distance by elapsed time.',
    'A value increases from 80 to 100. What is the percentage increase?|25|#|The increase of 20 is measured against the original 80.',
    'A team splits 45 tasks in the ratio 2 to 3. How many tasks does the smaller group take?|18|#|There are five parts of nine tasks each. The smaller share is two parts.',
    'Complete the sequence 2, 6, 12, 20, 30, …|42|#|The gaps increase by two each time. Add 12 to 30.',
    'Two workers each finish one identical task every 6 minutes. How many tasks do they finish together in 30 minutes?|10|#|Each worker completes five tasks in 30 minutes.',
    'The average of four marks is 70. Three marks are 60, 75 and 80. Find the fourth.|65|#|The required total is 280. Subtract 215.',
    'All compilers are programs. Some programs are free. Which conclusion must hold?|Every compiler is a program|All compilers are free|No compiler is free|Every program is a compiler|The first premise is guaranteed. The overlap between compilers and free programs is unknown.',
    'A clock reads 3 o’clock. What is the smaller angle between the hands in degrees?|90|#|Each hour represents 30 degrees. The hands are three hour intervals apart.'
  ]
};
export const subjects=Object.keys(content);
export const bank=subjects.flatMap((subject,s)=>content[subject].map((line,i)=>{
  const [prompt,answer,...rest]=line.split('|');
  const explanation=rest.pop();
  return {id:s+'-'+i,subject,prompt,answer,explanation,options:rest[0]==='#'?null:[answer,...rest]};
}));
export const byId=new Map(bank.map(q=>[q.id,q]));
export function correct(q,value){
  return typeof value==='string'&&value.trim()!==''&&(q.options?q.answer===value:
    /^[-+]?(?:\d+\.?\d*|\.\d+)$/.test(value.trim())&&Number(value)===Number(q.answer));
}
export function shuffle(values,rand=Math.random){
  const a=[...values];
  for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  return a;
}
export function progress(state,items=bank){
  const tried=items.filter(q=>state.answers[q.id]);
  const missed=tried.filter(q=>!correct(q,state.answers[q.id]));
  return {attempted:tried.length,mastered:tried.length-missed.length,missed};
}
