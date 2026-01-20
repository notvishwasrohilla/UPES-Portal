const totalCredits = 160;
const earnedCredits = 92;
const earnedPercent = (earnedCredits / totalCredits) * 100;

document.getElementById("creditsOuter").style.background =
  "conic-gradient(#334155 100%)";

document.getElementById("creditsInner").style.background =
  `conic-gradient(#4ade80 ${earnedPercent}%, #f87171 ${earnedPercent}% 100%)`;

document.getElementById("attendanceCircle").style.background =
  `conic-gradient(#38bdf8 0% 40%, #facc15 40% 70%, #a78bfa 70% 100%)`;

document.getElementById("learningCircle").style.background =
  `conic-gradient(#38bdf8 0% 30%, #facc15 30% 65%, #a78bfa 65% 100%)`;
