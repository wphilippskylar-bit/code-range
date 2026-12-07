/* Code Range — RangeKit build table. New tracks are created here; existing tracks are converted by listing their old stage ids in `old`. */
(function () {
  var RK = window.RK;
  RK.build({ track: 'win', pfx: 'win', unit: 'Module',
    domains: [
      { d: 1, tier: 'win-f', name: 'Command Prompt', old: ['win1'], wrapLab: 'win-m1-wrap', next: 'Module 2 · PowerShell' },
      { d: 2, tier: 'win-c', name: 'PowerShell', old: ['win2'], wrapLab: 'win-m2-wrap', next: 'the Active Directory track' }
    ] });
  RK.build({ track: 'linux', pfx: 'lnx', unit: 'Module',
    domains: [
      { d: 1, tier: 'lnx-f', name: 'Foundations', old: ['lnx1'], wrapLab: 'lxx-m1-wrap', next: 'Module 2 · Text and pipes' },
      { d: 2, tier: 'lnx-c', name: 'Text and pipes', old: ['lnx2'], wrapLab: 'lxx-m2-wrap', next: 'Module 3 · Permissions and scripts' },
      { d: 3, tier: 'lnx-p', name: 'Permissions and scripts', old: ['lnx3'], wrapLab: 'lxx-m3-wrap', next: 'Module 4 · Pro' },
      { d: 4, tier: 'lnx-x', name: 'Pro', old: ['lnx4', 'lnx5', 'lnx6', 'lnx7'], wrapLab: 'lxx-m4-wrap', next: 'the Windows track' }
    ] });
  RK.build({ track: 'ad', pfx: 'ad', unit: 'Module',
    domains: [
      { d: 1, tier: 'ad-f', name: 'Foundations', old: ['ad1', 'ad2'], wrapLab: 'adx-m1-wrap', next: 'Module 2 · Everyday administration' },
      { d: 2, tier: 'ad-c', name: 'Everyday administration', old: ['ad3', 'ad4', 'ad5'], wrapLab: 'adx-m2-wrap', next: 'Module 3 · Policy & authentication' },
      { d: 3, tier: 'ad-p', name: 'Policy & authentication', old: ['ad6', 'ad7'], wrapLab: 'adx-m3-wrap', next: 'Module 4 · Expert' },
      { d: 4, tier: 'ad-x', name: 'Expert', old: ['ad8', 'ad9'], wrapLab: 'adx-m4-wrap', next: 'the Remote Access track' }
    ] });
  RK.build({ track: 'remote', pfx: 'rem', unit: 'Module',
    trackDef: { name: 'Remote Access & Support', short: 'REM', subtitle: 'SSH, Remote Desktop, PowerShell remoting and secure remote support — all hands-on', after: 'ad' },
    domains: [
      { d: 1, tier: 'rem-f', tierDef: { name: 'Module 1 · Foundations', desc: 'Pick the right tool, SSH from the command line, Remote Desktop.' }, name: 'Foundations', wrapLab: 'rem-m1-wrap', next: 'Module 2 · Remote administration' },
      { d: 2, tier: 'rem-a', tierDef: { name: 'Module 2 · Remote administration', desc: 'PowerShell remoting, support workflow, troubleshooting, secure access.' }, name: 'Remote administration', wrapLab: 'rem-m2-wrap', next: 'the next track' }
    ] });
  RK.build({ track: 'py', pfx: 'py', unit: 'Module',
    domains: [
      { d: 1, tier: 'py-f', name: 'Foundations', old: ['py1'], oldByObj: { '1.1': 'py1' }, wrapLab: 'pyw-m1', next: 'Module 2 · Data & functions' },
      { d: 2, tier: 'py-c', name: 'Data & functions', old: ['py2'], oldByObj: { '2.1': 'py2' }, wrapLab: 'pyw-m2', next: 'Module 3 · Pro' },
      { d: 3, tier: 'py-p', name: 'Pro', old: ['py3'], oldByObj: { '3.1': 'py3' }, wrapLab: 'pyw-m3', next: 'Module 4 · Advanced' },
      { d: 4, tier: 'py-adv', name: 'Advanced', old: ['py4', 'py5'], oldByObj: { '4.1': 'py4', '4.2': 'py5' }, wrapLab: 'pyw-m4', next: 'Module 5 · Expert' },
      { d: 5, tier: 'py-exp', name: 'Expert', old: ['py6', 'py7', 'py8'], oldByObj: { '5.1': 'py6', '5.2': 'py7', '5.3': 'py8' }, wrapLab: 'pyw-m5', next: 'the JavaScript track' }
    ] });
  RK.build({ track: 'git', pfx: 'git', unit: 'Module',
    domains: [
      { d: 1, tier: 'git-f', name: 'Foundations', old: ['git1'], oldByObj: { '1.1': 'git1' }, wrapLab: 'gitw-m1', next: 'Module 2 · Branching & remotes' },
      { d: 2, tier: 'git-c', name: 'Branching & remotes', old: ['git2'], oldByObj: { '2.1': 'git2' }, wrapLab: 'gitw-m2', next: 'Module 3 · Expert' },
      { d: 3, tier: 'git-x', name: 'Expert', old: ['git3', 'git4', 'git5'], oldByObj: { '3.1': 'git3', '3.2': 'git4', '3.3': 'git5' }, wrapLab: 'gitw-m3', next: 'the AI Prompting track' }
    ] });
  RK.build({ track: 'sql', pfx: 'sql', unit: 'Module',
    domains: [
      { d: 1, tier: 'sql-f', name: 'Querying', old: ['sql1'], oldByObj: { '1.1': 'sql1' }, wrapLab: 'sqlw-m1', next: 'Module 2 · Aggregation & joins' },
      { d: 2, tier: 'sql-c', name: 'Aggregation & joins', old: ['sql2'], oldByObj: { '2.1': 'sql2' }, wrapLab: 'sqlw-m2', next: 'Module 3 · Pro' },
      { d: 3, tier: 'sql-p', name: 'Pro', old: ['sql3'], oldByObj: { '3.1': 'sql3' }, wrapLab: 'sqlw-m3', next: 'Module 4 · Advanced analytics' },
      { d: 4, tier: 'sql-adv', name: 'Advanced analytics', old: ['sql4'], oldByObj: { '4.1': 'sql4' }, wrapLab: 'sqlw-m4', next: 'Module 5 · Performance & real-world SQL' },
      { d: 5, tier: 'sql-exp', name: 'Performance & real-world SQL', old: ['sql5', 'sql6'], oldByObj: { '5.1': 'sql5', '5.2': 'sql6' }, wrapLab: 'sqlw-m5', next: 'the Python track' }
    ] });
  RK.build({ track: 'js', pfx: 'js', unit: 'Module',
    domains: [
      { d: 1, tier: 'js-f', name: 'Foundations', old: ['js1'], oldByObj: { '1.1': 'js1' }, wrapLab: 'jsw-m1', next: 'Module 2 · Arrays, objects & async' },
      { d: 2, tier: 'js-c', name: 'Arrays, objects & async', old: ['js2'], oldByObj: { '2.1': 'js2' }, wrapLab: 'jsw-m2', next: 'Module 3 · Advanced' },
      { d: 3, tier: 'js-adv', name: 'Advanced', old: ['js3', 'js4'], oldByObj: { '3.1': 'js3', '3.2': 'js4' }, wrapLab: 'jsw-m3', next: 'Module 4 · Expert' },
      { d: 4, tier: 'js-exp', name: 'Expert', old: ['js5', 'js6', 'js7'], oldByObj: { '4.1': 'js5', '4.2': 'js6', '4.3': 'js7' }, wrapLab: 'jsw-m4', next: 'the C++ track' }
    ] });
  RK.build({ track: 'zero', pfx: 'zr', unit: 'Module',
    domains: [
      { d: 1, tier: 'zero-1', name: 'First lines', old: ['z1'], oldByObj: { '1.1': 'z1' }, wrapLab: 'zw-m1', next: 'Module 2 · Choices & repeats' },
      { d: 2, tier: 'zero-2', name: 'Choices & repeats', old: ['z2'], oldByObj: { '2.1': 'z2' }, wrapLab: 'zw-m2', next: 'Module 3 · Lists & functions' },
      { d: 3, tier: 'zero-3', name: 'Lists & functions', old: ['z3'], oldByObj: { '3.1': 'z3' }, wrapLab: 'zw-m3', next: 'Module 4 · Text & dictionaries' },
      { d: 4, tier: 'zero-4', name: 'Text & dictionaries', old: ['z4', 'z5'], oldByObj: { '4.1': 'z4', '4.2': 'z5' }, wrapLab: 'zw-m4', next: 'Module 5 · First real programs' },
      { d: 5, tier: 'zero-5', name: 'First real programs', old: ['z6'], oldByObj: { '5.1': 'z6' }, wrapLab: 'zw-m5', next: 'the Python track' }
    ] });
  RK.build({ track: 'fix', pfx: 'fx', unit: 'Module',
    domains: [
      { d: 1, tier: 'fix-1', name: 'Read it', old: ['fx1'], oldByObj: { '1.1': 'fx1' }, wrapLab: 'fxw-m1', next: 'Module 2 · Fix it' },
      { d: 2, tier: 'fix-2', name: 'Fix it', old: ['fx2'], oldByObj: { '2.1': 'fx2' }, wrapLab: 'fxw-m2', next: 'Module 3 · Review AI code' },
      { d: 3, tier: 'fix-3', name: 'Review AI code', old: ['fx3'], oldByObj: { '3.1': 'fx3' }, wrapLab: 'fxw-m3', next: 'Module 4 · Security review' },
      { d: 4, tier: 'fix-4', name: 'Security review', old: ['fx4'], oldByObj: { '4.1': 'fx4' }, wrapLab: 'fxw-m4', next: 'Module 5 · Debug like a pro' },
      { d: 5, tier: 'fix-5', name: 'Debug like a pro', old: ['fx5'], oldByObj: { '5.1': 'fx5' }, wrapLab: 'fxw-m5', next: 'the next track' }
    ] });
  RK.build({ track: 'ai', pfx: 'ai', unit: 'Module',
    domains: [
      { d: 1, tier: 'ai-f', name: 'Prompting', old: ['ai1'], oldByObj: { '1.1': 'ai1' }, wrapLab: 'aiw-m1', next: 'Module 2 · Advanced' },
      { d: 2, tier: 'ai-adv', name: 'Advanced', old: ['ai2'], oldByObj: { '2.1': 'ai2' }, wrapLab: 'aiw-m2', next: 'Module 3 · Expert' },
      { d: 3, tier: 'ai-exp', name: 'Expert', old: ['ai3', 'ai4', 'ai5'], oldByObj: { '3.1': 'ai3', '3.2': 'ai4', '3.3': 'ai5' }, wrapLab: 'aiw-m3', next: 'the Review & Fix track' }
    ] });
  RK.build({ track: 'cpp', pfx: 'cpp', unit: 'Module',
    domains: [
      { d: 1, tier: 'cpp-f', name: 'Foundations', old: ['cpp1'], oldByObj: { '1.1': 'cpp1' }, wrapLab: 'cppw-m1', next: 'Module 2 · Memory & objects' },
      { d: 2, tier: 'cpp-c', name: 'Memory & objects', old: ['cpp2'], oldByObj: { '2.1': 'cpp2' }, wrapLab: 'cppw-m2', next: 'Module 3 · The STL' },
      { d: 3, tier: 'cpp-p', name: 'The STL', old: ['cpp3'], oldByObj: { '3.1': 'cpp3' }, wrapLab: 'cppw-m3', next: 'Module 4 · Modern C++' },
      { d: 4, tier: 'cpp-adv', name: 'Modern C++', old: ['cpp4'], oldByObj: { '4.1': 'cpp4' }, wrapLab: 'cppw-m4', next: 'Module 5 · Expert' },
      { d: 5, tier: 'cpp-exp', name: 'Expert', old: ['cpp5', 'cpp6'], oldByObj: { '5.1': 'cpp5', '5.2': 'cpp6' }, wrapLab: 'cppw-m5', next: 'the Git track' }
    ] });
})();
