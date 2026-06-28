function calculateSecurityScore(checklist) {
  if (!Array.isArray(checklist) || checklist.length === 0) {
    return {
      score: 0,
      missingControls: [],
      recommendations: []
    };
  }

  const missingControls = checklist
    .filter((control) => !control.enabled)
    .map((control) => control.label || control.key);

  const recommendations = checklist
    .filter((control) => !control.enabled)
    .map((control) => control.recommendation || `Enable ${control.label || control.key}`);

  const enabledCount = checklist.length - missingControls.length;
  const score = Math.round((enabledCount / checklist.length) * 100);

  return {
    score,
    missingControls,
    recommendations
  };
}

module.exports = {
  calculateSecurityScore
};
