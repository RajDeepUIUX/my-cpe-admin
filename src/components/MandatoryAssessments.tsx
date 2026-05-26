import { useState, useRef, useEffect } from 'react';
import './MandatoryAssessments.css';

// ── Drawer user pool (30 entries) ─────────────────────────────────────────────
const userPool = [
  { name: 'Thomas Anderson',  designation: 'Manager',          reportingManager: '-',              lastAssessed: 'Mar 03, 2026', status: 'Pending' },
  { name: 'Sarah Johnson',    designation: 'Senior Associate', reportingManager: 'Michael Brown',  lastAssessed: 'Mar 12, 2026', status: 'Completed' },
  { name: 'Emily Chen',       designation: 'Associate',        reportingManager: 'Sarah Johnson',  lastAssessed: 'Mar 05, 2026', status: 'Completed' },
  { name: 'Robert Williams',  designation: 'Partner',          reportingManager: 'Thomas Anderson',lastAssessed: 'Feb 28, 2026', status: 'Pending' },
  { name: 'Priya Patel',      designation: 'Senior Associate', reportingManager: 'Emily Chen',     lastAssessed: 'Mar 01, 2026', status: 'Completed' },
  { name: 'Kevin Park',       designation: 'Associate',        reportingManager: 'Sarah Johnson',  lastAssessed: '-',            status: 'Pending' },
  { name: 'Sophia Martinez',  designation: 'Manager',          reportingManager: '-',              lastAssessed: 'Feb 18, 2026', status: 'Completed' },
  { name: 'David Kim',        designation: 'Senior Associate', reportingManager: 'Thomas Anderson',lastAssessed: 'Feb 22, 2026', status: 'Completed' },
  { name: 'Rachel Green',     designation: 'Associate',        reportingManager: 'Emily Chen',     lastAssessed: 'Mar 06, 2026', status: 'Completed' },
  { name: 'Alex Turner',      designation: 'Partner',          reportingManager: '-',              lastAssessed: '-',            status: 'Pending' },
  { name: 'Jessica Lee',      designation: 'Associate',        reportingManager: 'Priya Patel',    lastAssessed: 'Mar 15, 2026', status: 'Completed' },
  { name: 'Michael Brown',    designation: 'Manager',          reportingManager: '-',              lastAssessed: 'Mar 20, 2026', status: 'Completed' },
  { name: 'Nina Patel',       designation: 'Senior Associate', reportingManager: 'Michael Brown',  lastAssessed: 'Mar 18, 2026', status: 'Pending' },
  { name: 'James Carter',     designation: 'Associate',        reportingManager: 'David Kim',      lastAssessed: 'Mar 10, 2026', status: 'Completed' },
  { name: 'Olivia Scott',     designation: 'Manager',          reportingManager: '-',              lastAssessed: 'Feb 25, 2026', status: 'Completed' },
  { name: 'Liam Hughes',      designation: 'Associate',        reportingManager: 'Rachel Green',   lastAssessed: '-',            status: 'Pending' },
  { name: 'Aisha Khan',       designation: 'Senior Associate', reportingManager: 'Olivia Scott',   lastAssessed: 'Mar 08, 2026', status: 'Completed' },
  { name: 'Carlos Rivera',    designation: 'Partner',          reportingManager: '-',              lastAssessed: 'Mar 02, 2026', status: 'Completed' },
  { name: 'Hannah White',     designation: 'Associate',        reportingManager: 'James Carter',   lastAssessed: '-',            status: 'Pending' },
  { name: 'Ethan Brooks',     designation: 'Senior Associate', reportingManager: 'Thomas Anderson',lastAssessed: 'Mar 17, 2026', status: 'Completed' },
  { name: 'Fatima Noor',      designation: 'Manager',          reportingManager: '-',              lastAssessed: 'Feb 20, 2026', status: 'Completed' },
  { name: 'Daniel Wu',        designation: 'Associate',        reportingManager: 'Sophia Martinez',lastAssessed: '-',            status: 'Pending' },
  { name: 'Mia Thompson',     designation: 'Senior Associate', reportingManager: 'Michael Brown',  lastAssessed: 'Mar 14, 2026', status: 'Completed' },
  { name: 'Noah Adams',       designation: 'Associate',        reportingManager: 'Aisha Khan',     lastAssessed: 'Mar 11, 2026', status: 'Completed' },
  { name: 'Chloe Davis',      designation: 'Partner',          reportingManager: '-',              lastAssessed: '-',            status: 'Pending' },
  { name: 'Lucas Evans',      designation: 'Associate',        reportingManager: 'Ethan Brooks',   lastAssessed: 'Mar 22, 2026', status: 'Completed' },
  { name: 'Zara Malik',       designation: 'Senior Associate', reportingManager: 'Carlos Rivera',  lastAssessed: 'Mar 07, 2026', status: 'Completed' },
  { name: 'Owen Harris',      designation: 'Manager',          reportingManager: '-',              lastAssessed: '-',            status: 'Pending' },
  { name: 'Isabella Clark',   designation: 'Associate',        reportingManager: 'Mia Thompson',   lastAssessed: 'Mar 19, 2026', status: 'Completed' },
  { name: 'Ryan Mitchell',    designation: 'Senior Associate', reportingManager: 'Fatima Noor',    lastAssessed: 'Mar 23, 2026', status: 'Completed' },
];

// ── Assessment data ────────────────────────────────────────────────────────────
const allAssessments = [
  { name: 'Accounting Fundamentals',                 level: 'Intermediate',             domain: 'Accounting', department: 'Tax Advisory', designation: 'Manager',          frequency: 'Annually',    learners: 26, completed: 18, pending: 8  },
  { name: 'Practical Applications of US GAAP',       level: 'Basic',                    domain: 'Accounting', department: 'Tax Advisory', designation: 'Manager',          frequency: 'Annually',    learners: 26, completed: 10, pending: 16 },
  { name: 'CPA Ethics and Professional Conduct',     level: 'Basic',                    domain: 'Others',     department: 'Audit',        designation: 'Senior Associate', frequency: 'Bi-Annually', learners: 8,  completed: 6,  pending: 2  },
  { name: 'Federal Tax Law Update',                  level: 'Intermediate',             domain: 'Tax',        department: 'Tax Advisory', designation: 'Partner',          frequency: 'Annually',    learners: 6,  completed: 4,  pending: 2  },
  { name: 'GAAS & Auditing Standards',               level: 'Advanced',                 domain: 'Auditing',   department: 'Audit',        designation: 'Manager',          frequency: 'Annually',    learners: 6,  completed: 4,  pending: 2  },
  { name: 'Financial Statement Analysis',            level: 'Basic to Intermediate',    domain: 'Accounting', department: 'Consulting',   designation: 'Associate',        frequency: 'Quarterly',   learners: 26, completed: 20, pending: 6  },
  { name: 'Anti-Money Laundering (AML) Compliance', level: 'Basic',                    domain: 'Others',     department: 'Management',   designation: 'Partner',          frequency: 'Annually',    learners: 6,  completed: 6,  pending: 0  },
  { name: 'Data Privacy & GDPR Essentials',          level: 'Intermediate',             domain: 'Others',     department: 'Consulting',   designation: 'Senior Associate', frequency: 'Annually',    learners: 7,  completed: 3,  pending: 4  },
  { name: 'Governmental Accounting Standards',       level: 'Advanced',                 domain: 'Accounting', department: 'Audit',        designation: 'Manager',          frequency: 'Bi-Annually', learners: 6,  completed: 2,  pending: 4  },
  { name: 'Risk Assessment & Internal Controls',     level: 'Intermediate to Advanced', domain: 'Auditing',   department: 'Management',   designation: 'Partner',          frequency: 'Annually',    learners: 6,  completed: 5,  pending: 1  },
];

const levelOptions = ['All', 'Basic', 'Basic to Intermediate', 'Intermediate', 'Intermediate to Advanced', 'Advanced', 'Basic to Advanced'];
const domainOptions = ['All', 'Accounting', 'Auditing', 'Tax', 'Others'];
const departmentOptions = ['All', 'Tax Advisory', 'Audit', 'Consulting', 'Management'];

const allManagers = ['All', '-', 'Michael Brown', 'Thomas Anderson', 'Sarah Johnson', 'Emily Chen', 'Olivia Scott', 'Carlos Rivera', 'Sophia Martinez', 'Fatima Noor'];
const scoreCardOptions = ['All', 'Pending', "Doesn't Match", 'Below Expectations', 'Meets Expectations', 'Exceeds Expectations'];

interface DrawerDropdownProps {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}

const DrawerDropdown = ({ label, value, options, onChange }: DrawerDropdownProps) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handler = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);
  return (
    <div className="mad-dropdown" ref={ref}>
      <span className="mad-dropdown-label">{label}</span>
      <div className={`mad-dropdown-trigger ${open ? 'open' : ''}`} onClick={() => setOpen(o => !o)}>
        <span className="mad-dropdown-value">{value}</span>
        <svg className={`mad-dropdown-chevron ${open ? 'open' : ''}`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9" /></svg>
      </div>
      {open && (
        <div className="mad-dropdown-menu">
          {options.map(opt => (
            <div key={opt} className={`mad-dropdown-item ${value === opt ? 'selected' : ''}`} onClick={() => { onChange(opt); setOpen(false); }}>{opt}</div>
          ))}
        </div>
      )}
    </div>
  );
};

interface MandatoryAssessmentsProps {
  onNavigate: (screen: string) => void;
  onViewDetail?: (assessment: any) => void;
}

const MandatoryAssessments = ({ onNavigate }: MandatoryAssessmentsProps) => {
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState('All');
  const [domainFilter, setDomainFilter] = useState('All');
  const [deptFilter, setDeptFilter] = useState('All');
  const [openFilter, setOpenFilter] = useState<string | null>(null);

  // Drawer state
  const [drawerAssessment, setDrawerAssessment] = useState<any | null>(null);
  const [drawerManager, setDrawerManager] = useState('All');
  const [drawerScoreCard, setDrawerScoreCard] = useState('All');

  const filtered = allAssessments.filter((a) => {
    if (search && !a.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (levelFilter !== 'All' && a.level !== levelFilter) return false;
    if (domainFilter !== 'All' && a.domain !== domainFilter) return false;
    if (deptFilter !== 'All' && a.department !== deptFilter) return false;
    return true;
  });

  const openDrawer = (a: any) => {
    setDrawerAssessment(a);
    setDrawerManager('All');
    setDrawerScoreCard('All');
  };

  const closeDrawer = () => setDrawerAssessment(null);

  // Drawer entries: slice userPool to learners count
  const drawerEntries = drawerAssessment
    ? userPool.slice(0, drawerAssessment.learners).filter((u) => {
        if (drawerManager !== 'All' && u.reportingManager !== drawerManager) return false;
        if (drawerScoreCard !== 'All') {
          if (drawerScoreCard === 'Pending' && u.status !== 'Pending') return false;
          if (drawerScoreCard === 'Pass' && u.status !== 'Completed') return false;
          if (drawerScoreCard === 'Fail' && u.status !== 'Completed') return false;
        }
        return true;
      })
    : [];

  const renderDropdown = (label: string, value: string, options: string[], setValue: (v: string) => void, id: string) => (
    <div className="ma-filter-dropdown">
      <span className="ma-filter-label">{label}</span>
      <div
        className={`ma-filter-trigger ${openFilter === id ? 'open' : ''}`}
        onClick={() => setOpenFilter(openFilter === id ? null : id)}
      >
        <span className="ma-filter-value">{value}</span>
        <svg className={`ma-filter-chevron ${openFilter === id ? 'open' : ''}`} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9" /></svg>
      </div>
      {openFilter === id && (
        <div className="ma-filter-menu">
          {options.map((opt) => (
            <div key={opt} className={`ma-filter-item ${value === opt ? 'selected' : ''}`} onClick={() => { setValue(opt); setOpenFilter(null); }}>{opt}</div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="ma-page">
      <div className="ma-fixed-header">
        <div className="ma-breadcrumb">
          <span className="ma-breadcrumb-link" onClick={() => onNavigate('dashboard')}>Home</span>
          <span className="ma-breadcrumb-sep">&gt;</span>
          <span className="ma-breadcrumb-link" onClick={() => onNavigate('assessments')}>Assessments</span>
          <span className="ma-breadcrumb-sep">&gt;</span>
          <span className="ma-breadcrumb-current">Mandatory Assessment</span>
        </div>

        <div className="ma-title-row">
          <div>
            <h1 className="ma-title">Mandatory Assessment</h1>
            <p className="ma-subtitle">Track and manage mandatory assessments assigned across your firm.</p>
          </div>
          <div className="ma-search-wrap">
            <svg className="ma-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
            <input type="text" className="ma-search" placeholder="Search assessments..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>

        <div className="ma-filters-row">
          {renderDropdown('Level', levelFilter, levelOptions, setLevelFilter, 'level')}
          {renderDropdown('Domain', domainFilter, domainOptions, setDomainFilter, 'domain')}
          {renderDropdown('Department', deptFilter, departmentOptions, setDeptFilter, 'dept')}
          <button className="ma-btn-apply" onClick={() => setOpenFilter(null)}>Apply</button>
          <button className="ma-btn-clear" onClick={() => { setLevelFilter('All'); setDomainFilter('All'); setDeptFilter('All'); }}>Clear All</button>
        </div>

        <div className="ma-info-banner">
          <span className="ma-info-count">{filtered.length} assessment{filtered.length !== 1 ? 's' : ''}</span>
        </div>
      </div>

      <div className="ma-scroll-body">
        <div className="ma-table-wrap">
          <table className="ma-table">
            <thead>
              <tr>
                <th>Assessment Name</th>
                <th>Level</th>
                <th>Domain</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Frequency</th>
                <th>Learners</th>
                <th>Completed</th>
                <th>Pending</th>
                <th>Report</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={10} className="ma-empty">No assessments found</td></tr>
              ) : (
                filtered.map((a, idx) => (
                  <tr key={idx}>
                    <td className="ma-td-name">{a.name}</td>
                    <td><span className="ma-level-badge">{a.level}</span></td>
                    <td>{a.domain}</td>
                    <td>{a.department}</td>
                    <td>{a.designation}</td>
                    <td>{a.frequency}</td>
                    <td><span className={a.learners > 0 ? 'ma-count-green' : 'ma-count-zero'}>{a.learners}</span></td>
                    <td><span className={a.completed > 0 ? 'ma-count-green' : 'ma-count-zero'}>{a.completed}</span></td>
                    <td><span className={a.pending > 0 ? 'ma-count-orange' : 'ma-count-zero'}>{a.pending}</span></td>
                    <td><span className="ma-view-link" onClick={() => openDrawer(a)}>View</span></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="ma-pagination-bar">
          Showing <strong>1–{filtered.length}</strong> of <strong>{filtered.length}</strong> Records
        </div>
      </div>

      {/* ── Report Drawer ── */}
      {drawerAssessment && (
        <>
          <div className="mad-overlay" onClick={closeDrawer} />
          <div className="mad-drawer">
            {/* Header */}
            <div className="mad-header">
              <div>
                <h2 className="mad-title">{drawerAssessment.name}</h2>
                <p className="mad-subtitle">
                  <strong>Department :</strong> {drawerAssessment.department}
                  <span className="mad-sep">|</span>
                  <strong>Designation :</strong> {drawerAssessment.designation}
                </p>
              </div>
              <button className="mad-close" onClick={closeDrawer}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            {/* Filters */}
            <div className="mad-filters">
              <DrawerDropdown label="Reporting Manager" value={drawerManager} options={allManagers} onChange={setDrawerManager} />
              <DrawerDropdown label="Score Card" value={drawerScoreCard} options={scoreCardOptions} onChange={setDrawerScoreCard} />
              <button className="mad-btn-apply">Apply</button>
              <button className="mad-btn-clear" onClick={() => { setDrawerManager('All'); setDrawerScoreCard('All'); }}>Clear All</button>
            </div>

            {/* Table */}
            <div className="mad-table-wrap">
              <table className="mad-table">
                <thead>
                  <tr>
                    <th>User Name</th>
                    <th>Designation</th>
                    <th>Reporting Manager</th>
                    <th>Last assessed</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {drawerEntries.length === 0 ? (
                    <tr><td colSpan={5} className="mad-empty">No records found</td></tr>
                  ) : (
                    drawerEntries.map((u, i) => (
                      <tr key={i}>
                        <td className="mad-td-name">{u.name}</td>
                        <td>{u.designation}</td>
                        <td>{u.reportingManager}</td>
                        <td>{u.lastAssessed}</td>
                        <td>
                          <span className={u.status === 'Completed' ? 'mad-badge-completed' : 'mad-badge-pending'}>
                            {u.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="mad-footer">
              Showing <strong>{drawerEntries.length}</strong> of <strong>{drawerAssessment.learners}</strong> Records
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default MandatoryAssessments;
