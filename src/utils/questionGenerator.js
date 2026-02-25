const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const generateOptions = (correct, range = 50) => {
  const options = [correct];
  while (options.length < 4) {
    const wrong = correct + rand(-range, range);
    if (wrong > 0 && !options.includes(wrong)) {
      options.push(wrong);
    }
  }
  return options.sort(() => Math.random() - 0.5);
};

const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
const lcm = (a, b) => (a * b) / gcd(a, b);

export const generateQuestions = () => {
  const questions = [];

  // 1. LCM
  const n1 = rand(50, 100), n2 = rand(100, 150);
  const ans1 = lcm(n1, n2);
  questions.push({
    question: `Find the LCM of ${n1} and ${n2}.`,
    options: generateOptions(ans1, 100),
    correct: ans1,
    marks: 2
  });

  // 2. HCF and LCM relation
  const hcf2 = rand(10, 20), prod2 = rand(1500, 2500);
  const ans2 = Math.floor(prod2 / hcf2);
  questions.push({
    question: `If HCF of two numbers is ${hcf2} and their product is ${prod2}, find their LCM.`,
    options: generateOptions(ans2, 50),
    correct: ans2,
    marks: 2
  });

  // 3. Smallest number divisible
  const a3 = rand(2, 5), b3 = rand(3, 6), c3 = rand(4, 7);
  const ans3 = lcm(lcm(a3, b3), c3);
  questions.push({
    question: `Find the smallest number divisible by ${a3}, ${b3} and ${c3}.`,
    options: generateOptions(ans3, 20),
    correct: ans3,
    marks: 2
  });

  // 4. HCF
  const n4a = rand(80, 120), n4b = rand(120, 180);
  const ans4 = gcd(n4a, n4b);
  questions.push({
    question: `Find the HCF of ${n4a} and ${n4b}.`,
    options: generateOptions(ans4, 10),
    correct: ans4,
    marks: 2
  });

  // 5-7. BODMAS
  const a5 = rand(40, 60), b5 = rand(4, 8), c5 = rand(2, 4), d5 = rand(3, 7), e5 = rand(2, 5);
  const ans5 = Math.floor(a5 / b5 * c5 + d5 - e5);
  questions.push({
    question: `${a5} ÷ ${b5} × ${c5} + ${d5} − ${e5} = ?`,
    options: generateOptions(ans5, 10),
    correct: ans5,
    marks: 2
  });

  const a6 = rand(20, 30), b6 = rand(3, 7), c6 = rand(2, 5), d6 = rand(4, 8), e6 = rand(5, 10);
  const ans6 = Math.floor((a6 - b6 * c6) / d6 + e6);
  questions.push({
    question: `(${a6} − ${b6} × ${c6}) ÷ ${d6} + ${e6} = ?`,
    options: generateOptions(ans6, 5),
    correct: ans6,
    marks: 2
  });

  const a7 = rand(80, 120), b7 = rand(15, 25), c7 = rand(2, 4);
  const ans7 = Math.floor(a7 - (b7 / (c7 * 2)));
  questions.push({
    question: `${a7} − {${b7} ÷ (${c7} × 2)} = ?`,
    options: generateOptions(ans7, 10),
    correct: ans7,
    marks: 2
  });

  // 8. Decimal to fraction
  const decimals = [0.25, 0.375, 0.5, 0.625, 0.75];
  const fractions = ["1/4", "3/8", "1/2", "5/8", "3/4"];
  const idx8 = rand(0, 4);
  questions.push({
    question: `Convert ${decimals[idx8]} into fraction.`,
    options: [fractions[idx8], fractions[(idx8 + 1) % 5], fractions[(idx8 + 2) % 5], fractions[(idx8 + 3) % 5]].sort(() => Math.random() - 0.5),
    correct: fractions[idx8],
    marks: 2
  });

  // 9. Fraction of number
  const num9 = rand(200, 400), frac9 = rand(2, 5);
  const ans9 = Math.floor((frac9 / (frac9 + 2)) * num9);
  questions.push({
    question: `${frac9}/${frac9 + 2} of ${num9} = ?`,
    options: generateOptions(ans9, 30),
    correct: ans9,
    marks: 2
  });

  // 10. Decimal addition
  const a10 = (rand(5, 10) + 0.25), b10 = (rand(2, 6) + 0.75);
  const ans10 = (a10 + b10).toFixed(2);
  questions.push({
    question: `${a10} + ${b10} = ?`,
    options: [ans10, (parseFloat(ans10) + 1).toFixed(2), (parseFloat(ans10) - 1).toFixed(2), (parseFloat(ans10) + 0.5).toFixed(2)].sort(() => Math.random() - 0.5),
    correct: ans10,
    marks: 2
  });

  // 11-15. Percentage
  const per11 = rand(15, 25), num11 = rand(600, 900);
  const ans11 = Math.floor((per11 / 100) * num11);
  questions.push({
    question: `Find ${per11}% of ${num11}.`,
    options: generateOptions(ans11, 30),
    correct: ans11,
    marks: 2
  });

  const inc12 = rand(15, 25), dec12 = rand(8, 15);
  const ans12 = (inc12 - dec12 - (inc12 * dec12) / 100).toFixed(1);
  questions.push({
    question: `A number is increased by ${inc12}% and then decreased by ${dec12}%. Find net % change.`,
    options: [ans12 + "%", (parseFloat(ans12) + 2).toFixed(1) + "%", (parseFloat(ans12) - 2).toFixed(1) + "%", (parseFloat(ans12) + 5).toFixed(1) + "%"].sort(() => Math.random() - 0.5),
    correct: ans12 + "%",
    marks: 2
  });

  const per13 = rand(30, 40), val13 = rand(250, 350);
  const ans13 = Math.floor((val13 * 100) / per13);
  questions.push({
    question: `If ${per13}% of a number is ${val13}, find the number.`,
    options: generateOptions(ans13, 100),
    correct: ans13,
    marks: 2
  });

  const old14 = rand(18000, 22000), new14 = old14 + rand(2000, 4000);
  const ans14 = (((new14 - old14) / old14) * 100).toFixed(1);
  questions.push({
    question: `Salary increased from ${old14} to ${new14}. Find percentage increase.`,
    options: [ans14 + "%", (parseFloat(ans14) + 2).toFixed(1) + "%", (parseFloat(ans14) - 2).toFixed(1) + "%", (parseFloat(ans14) + 5).toFixed(1) + "%"].sort(() => Math.random() - 0.5),
    correct: ans14 + "%",
    marks: 2
  });

  const orig15 = rand(700, 900), dec15 = rand(20, 30);
  const ans15 = Math.floor(orig15 * (1 - dec15 / 100));
  questions.push({
    question: `A price decreased by ${dec15}%. What is new price if original was ${orig15}?`,
    options: generateOptions(ans15, 50),
    correct: ans15,
    marks: 2
  });

  // 16-20. Profit & Loss
  const cp16 = rand(1000, 1500), sp16 = cp16 + rand(200, 400);
  const ans16 = (((sp16 - cp16) / cp16) * 100).toFixed(1);
  questions.push({
    question: `CP = ${cp16}, SP = ${sp16}. Find profit %.`,
    options: [ans16 + "%", (parseFloat(ans16) + 3).toFixed(1) + "%", (parseFloat(ans16) - 3).toFixed(1) + "%", (parseFloat(ans16) + 7).toFixed(1) + "%"].sort(() => Math.random() - 0.5),
    correct: ans16 + "%",
    marks: 2
  });

  const mrp17 = rand(1800, 2200), disc17 = rand(8, 15);
  const ans17 = Math.floor(mrp17 * (1 - disc17 / 100));
  questions.push({
    question: `A shopkeeper gives ${disc17}% discount on ${mrp17}. Find selling price.`,
    options: generateOptions(ans17, 100),
    correct: ans17,
    marks: 2
  });

  const cp18 = rand(700, 900), loss18 = rand(12, 18);
  const ans18 = Math.floor(cp18 * (1 - loss18 / 100));
  questions.push({
    question: `If loss is ${loss18}% and CP = ${cp18}, find SP.`,
    options: generateOptions(ans18, 50),
    correct: ans18,
    marks: 2
  });

  const sp19 = rand(900, 1100), prof19 = rand(18, 25);
  const ans19 = Math.floor(sp19 / (1 + prof19 / 100));
  questions.push({
    question: `An article sold for ${sp19} at ${prof19}% profit. Find CP.`,
    options: generateOptions(ans19, 80),
    correct: ans19,
    marks: 2
  });

  const cp20 = rand(450, 550), sp20 = cp20 + rand(50, 100);
  const ans20 = (((sp20 - cp20) / cp20) * 100).toFixed(1);
  questions.push({
    question: `Find profit % if CP = ${cp20} and SP = ${sp20}.`,
    options: [ans20 + "%", (parseFloat(ans20) + 3).toFixed(1) + "%", (parseFloat(ans20) - 3).toFixed(1) + "%", (parseFloat(ans20) + 6).toFixed(1) + "%"].sort(() => Math.random() - 0.5),
    correct: ans20 + "%",
    marks: 2
  });

  // 21-25. Interest
  const p21 = rand(4000, 6000), r21 = rand(6, 10), t21 = rand(2, 4);
  const ans21 = Math.floor((p21 * r21 * t21) / 100);
  questions.push({
    question: `Find SI on ${p21} at ${r21}% for ${t21} years.`,
    options: generateOptions(ans21, 200),
    correct: ans21,
    marks: 2
  });

  const p22 = rand(1800, 2200), r22 = rand(8, 12), t22 = 2;
  const ans22 = Math.floor(p22 * Math.pow(1 + r22 / 100, t22));
  questions.push({
    question: `Find amount on ${p22} at ${r22}% for ${t22} years (CI).`,
    options: generateOptions(ans22, 200),
    correct: ans22,
    marks: 2
  });

  const p23 = rand(2800, 3200), r23 = rand(4, 7), t23 = 2;
  const ans23 = Math.floor(p23 * (Math.pow(1 + r23 / 100, t23) - 1));
  questions.push({
    question: `Find CI on ${p23} at ${r23}% for ${t23} years.`,
    options: generateOptions(ans23, 100),
    correct: ans23,
    marks: 2
  });

  const p24 = rand(900, 1100), r24 = rand(8, 12);
  const si24 = (p24 * r24 * 2) / 100;
  const ci24 = p24 * (Math.pow(1 + r24 / 100, 2) - 1);
  const ans24 = Math.floor(ci24 - si24);
  questions.push({
    question: `Difference between SI & CI for 2 years on ${p24} at ${r24}%.`,
    options: generateOptions(ans24, 20),
    correct: ans24,
    marks: 2
  });

  const p25 = rand(3500, 4500), si25 = rand(700, 900), t25 = 2;
  const ans25 = Math.floor((si25 * 100) / (p25 * t25));
  questions.push({
    question: `Find rate if SI on ${p25} for ${t25} years is ${si25}.`,
    options: generateOptions(ans25, 5),
    correct: ans25,
    marks: 2
  });

  // 26-29. Ratio
  const total26 = rand(1000, 1500), r1_26 = rand(2, 5), r2_26 = rand(4, 7);
  const ans26 = Math.floor((r1_26 / (r1_26 + r2_26)) * total26);
  questions.push({
    question: `Divide ${total26} in ratio ${r1_26}:${r2_26}. Find first part.`,
    options: generateOptions(ans26, 100),
    correct: ans26,
    marks: 2
  });

  questions.push({
    question: `If 2x : 5x, simplify the ratio.`,
    options: ["2:5", "1:2", "3:5", "2:3"].sort(() => Math.random() - 0.5),
    correct: "2:5",
    marks: 2
  });

  const r1_28 = rand(3, 6), r2_28 = rand(5, 8), profit28 = rand(4000, 6000);
  const ans28 = Math.floor((r1_28 / (r1_28 + r2_28)) * profit28);
  questions.push({
    question: `A and B invest in ratio ${r1_28}:${r2_28}. Profit = ${profit28}. Find A's share.`,
    options: generateOptions(ans28, 500),
    correct: ans28,
    marks: 2
  });

  const a29 = rand(3, 6), b29 = rand(5, 9), c29 = rand(2, 5), d29 = rand(4, 7);
  const gcd29 = gcd(a29 * c29, b29 * d29);
  const ans29 = `${(a29 * c29) / gcd29}:${(b29 * d29) / gcd29}`;
  questions.push({
    question: `If a/b = ${a29}/${b29} and b/c = ${c29}/${d29}, find a:c.`,
    options: [ans29, `${a29}:${d29}`, `${c29}:${b29}`, `${a29 + 1}:${d29 + 1}`].sort(() => Math.random() - 0.5),
    correct: ans29,
    marks: 2
  });

  // 30-32. Average
  const avg30 = rand(25, 35), n30 = rand(4, 7);
  const ans30 = avg30 * n30;
  questions.push({
    question: `Average of ${n30} numbers is ${avg30}. Find total sum.`,
    options: generateOptions(ans30, 30),
    correct: ans30,
    marks: 2
  });

  const n31 = rand(8, 12), avg31 = rand(35, 45), leave31 = rand(50, 70);
  const ans31 = ((n31 * avg31 - leave31) / (n31 - 1)).toFixed(1);
  questions.push({
    question: `Average of ${n31} students is ${avg31}. One leaves (score ${leave31}). New average?`,
    options: [ans31, (parseFloat(ans31) + 2).toFixed(1), (parseFloat(ans31) - 2).toFixed(1), (parseFloat(ans31) + 5).toFixed(1)].sort(() => Math.random() - 0.5),
    correct: ans31,
    marks: 2
  });

  const n32 = rand(10, 15), avg32 = rand(20, 30);
  const ans32 = n32 * avg32;
  questions.push({
    question: `Average of ${n32} numbers is ${avg32}. What is sum?`,
    options: generateOptions(ans32, 50),
    correct: ans32,
    marks: 2
  });

  // 33-36. Work
  const d1_33 = rand(12, 18), d2_33 = rand(18, 24);
  const ans33 = ((d1_33 * d2_33) / (d1_33 + d2_33)).toFixed(1);
  questions.push({
    question: `A can do work in ${d1_33} days. B in ${d2_33} days. Together in how many days?`,
    options: [ans33, (parseFloat(ans33) + 2).toFixed(1), (parseFloat(ans33) - 2).toFixed(1), (parseFloat(ans33) + 4).toFixed(1)].sort(() => Math.random() - 0.5),
    correct: ans33,
    marks: 2
  });

  const total34 = rand(10, 15), done34 = rand(3, 6);
  const ans34 = `${done34}/${total34}`;
  questions.push({
    question: `A does work in ${total34} days. How much work in ${done34} days?`,
    options: [ans34, `${done34 + 1}/${total34}`, `${done34}/${total34 + 2}`, `${done34 - 1}/${total34}`].sort(() => Math.random() - 0.5),
    correct: ans34,
    marks: 2
  });

  const h1_35 = rand(6, 10), h2_35 = rand(10, 15);
  const ans35 = ((h1_35 * h2_35) / (h1_35 + h2_35)).toFixed(1);
  questions.push({
    question: `A pipe fills tank in ${h1_35} hours. Another in ${h2_35} hours. Together?`,
    options: [ans35, (parseFloat(ans35) + 1).toFixed(1), (parseFloat(ans35) - 1).toFixed(1), (parseFloat(ans35) + 2).toFixed(1)].sort(() => Math.random() - 0.5),
    correct: ans35,
    marks: 2
  });

  const fill36 = rand(5, 8), empty36 = rand(8, 12);
  const ans36 = ((fill36 * empty36) / (empty36 - fill36)).toFixed(1);
  questions.push({
    question: `A pipe fills in ${fill36} hrs, leak empties in ${empty36} hrs. Time to fill tank?`,
    options: [ans36, (parseFloat(ans36) + 2).toFixed(1), (parseFloat(ans36) - 2).toFixed(1), (parseFloat(ans36) + 4).toFixed(1)].sort(() => Math.random() - 0.5),
    correct: ans36,
    marks: 2
  });

  // 37-42. Speed/Distance
  const dist37 = rand(200, 300), time37 = rand(3, 5);
  const ans37 = Math.floor(dist37 / time37);
  questions.push({
    question: `Speed of ${dist37} km in ${time37} hours?`,
    options: generateOptions(ans37, 15),
    correct: ans37,
    marks: 2
  });

  const len38 = rand(120, 180), time38 = rand(12, 18);
  const ans38 = ((len38 / time38) * 3.6).toFixed(1);
  questions.push({
    question: `A train ${len38} m long crosses pole in ${time38} sec. Find speed (km/h).`,
    options: [ans38, (parseFloat(ans38) + 5).toFixed(1), (parseFloat(ans38) - 5).toFixed(1), (parseFloat(ans38) + 10).toFixed(1)].sort(() => Math.random() - 0.5),
    correct: ans38,
    marks: 2
  });

  const tlen39 = rand(180, 220), plen39 = rand(280, 320), time39 = rand(20, 30);
  const ans39 = (((tlen39 + plen39) / time39) * 3.6).toFixed(1);
  questions.push({
    question: `Train ${tlen39} m crosses ${plen39} m platform in ${time39} sec. Speed (km/h)?`,
    options: [ans39, (parseFloat(ans39) + 10).toFixed(1), (parseFloat(ans39) - 10).toFixed(1), (parseFloat(ans39) + 20).toFixed(1)].sort(() => Math.random() - 0.5),
    correct: ans39,
    marks: 2
  });

  const boat40 = rand(10, 15), stream40 = rand(2, 4);
  const ans40 = boat40 + stream40;
  questions.push({
    question: `Boat speed ${boat40} km/h, stream ${stream40} km/h. Downstream speed?`,
    options: generateOptions(ans40, 5),
    correct: ans40,
    marks: 2
  });

  const boat41 = rand(12, 18), stream41 = rand(3, 6);
  const ans41 = boat41 - stream41;
  questions.push({
    question: `Boat upstream speed if boat ${boat41} km/h and stream ${stream41} km/h?`,
    options: generateOptions(ans41, 5),
    correct: ans41,
    marks: 2
  });

  const kmh42 = rand(45, 72);
  const ans42 = (kmh42 / 3.6).toFixed(1);
  questions.push({
    question: `Convert ${kmh42} km/h into m/s.`,
    options: [ans42, (parseFloat(ans42) + 2).toFixed(1), (parseFloat(ans42) - 2).toFixed(1), (parseFloat(ans42) + 5).toFixed(1)].sort(() => Math.random() - 0.5),
    correct: ans42,
    marks: 2
  });

  // 43-45. Algebra
  const x43 = rand(3, 8);
  const ans43 = `x² + ${2 * x43}x + ${x43 * x43}`;
  questions.push({
    question: `Expand (x + ${x43})².`,
    options: [ans43, `x² + ${2 * x43}x + ${x43 * x43 + 1}`, `x² + ${2 * x43 + 1}x + ${x43 * x43}`, `x² + ${2 * x43 - 1}x + ${x43 * x43}`].sort(() => Math.random() - 0.5),
    correct: ans43,
    marks: 2
  });

  const a44 = rand(3, 7), b44 = rand(6, 12);
  const ans44 = (-b44 / a44).toFixed(1);
  questions.push({
    question: `Solve ${a44}x + ${b44} = 0.`,
    options: [ans44, (parseFloat(ans44) + 1).toFixed(1), (parseFloat(ans44) - 1).toFixed(1), (parseFloat(ans44) + 2).toFixed(1)].sort(() => Math.random() - 0.5),
    correct: ans44,
    marks: 2
  });

  const a45 = rand(6, 10), b45 = rand(2, 5);
  const ans45 = (a45 - b45) * (a45 - b45);
  questions.push({
    question: `Find value of (a − b)² if a = ${a45}, b = ${b45}.`,
    options: generateOptions(ans45, 10),
    correct: ans45,
    marks: 2
  });

  // 46-48. Geometry
  const r46 = rand(10, 20);
  const ans46 = Math.floor(3.14 * r46 * r46);
  questions.push({
    question: `Find area of circle if radius = ${r46} cm.`,
    options: generateOptions(ans46, 100),
    correct: ans46,
    marks: 2
  });

  const r47 = rand(5, 10), h47 = rand(8, 15);
  const ans47 = Math.floor(3.14 * r47 * r47 * h47);
  questions.push({
    question: `Find volume of cylinder if r = ${r47} cm, h = ${h47} cm.`,
    options: generateOptions(ans47, 200),
    correct: ans47,
    marks: 2
  });

  const base48 = rand(15, 25), height48 = rand(10, 20);
  const ans48 = Math.floor((base48 * height48) / 2);
  questions.push({
    question: `Find area of triangle with base ${base48} cm and height ${height48} cm.`,
    options: generateOptions(ans48, 50),
    correct: ans48,
    marks: 2
  });

  // 49-50. Trigonometry
  questions.push({
    question: `If sinθ = 1/2, find θ (from standard angles).`,
    options: ["30°", "45°", "60°", "90°"].sort(() => Math.random() - 0.5),
    correct: "30°",
    marks: 2
  });

  questions.push({
    question: `If cosθ = √3/2, find θ.`,
    options: ["30°", "45°", "60°", "90°"].sort(() => Math.random() - 0.5),
    correct: "30°",
    marks: 2
  });

  return questions;
};
