import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, MessageSquare, FileText, Trophy, Settings, X, Plus, Menu, Pin, PinOff, LogOut } from 'lucide-react';
import BrandMark from '../Brand/BrandMark.jsx';
import { useAuth } from '../../contexts/AuthContext';
import styles from './Sidebar.module.css';

const ROLE_LABELS = { admin: 'Admin', evaluator: 'Evaluator', user: 'Learner' };
const roleLabel = (role) => ROLE_LABELS[role] ?? 'Learner';

const BASE_NAV_ITEMS = [
  { icon: LayoutDashboard, label: 'Home',           path: '/dashboard' },
  { icon: MessageSquare,   label: 'Your topics',    path: '/my-questions' },
  { icon: FileText,        label: 'Knowledge base', path: '/rag-documents' },
  { icon: Trophy,          label: 'Leaderboard',    path: '/leaderboard' },
];

export default function Sidebar({ isOpen = false, onClose, collapsed = false, pinned = false, onExpand, onCollapse, onTogglePin }) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const navItems = ['admin', 'evaluator'].includes(user?.role)
    ? [...BASE_NAV_ITEMS, { icon: Settings, label: 'Admin', path: '/admin' }]
    : BASE_NAV_ITEMS;

  return (
    <aside
      className={`${styles.sidebar} ${isOpen ? styles['sidebar--open'] : ''} ${
        collapsed ? styles['sidebar--collapsed'] : ''
      }`}
    >
      <div className={styles.sidebar__header}>
        {onClose && (
          <button
            type='button'
            className={styles.sidebar__close}
            onClick={onClose}
            aria-label='Close menu'
          >
            <X size={20} />
          </button>
        )}
        {collapsed && onExpand && (
          <button
            type='button'
            className={styles.sidebar__expandToggle}
            onClick={onExpand}
            aria-label='Expand sidebar'
            title='Expand sidebar'
          >
            <Menu size={20} />
          </button>
        )}
        {!collapsed && (onTogglePin || onCollapse) && (
          <div className={styles.sidebar__headerControls}>
            {onTogglePin && (
              <button
                type='button'
                className={`${styles.sidebar__iconBtn} ${
                  pinned ? styles['sidebar__iconBtn--active'] : ''
                }`}
                onClick={onTogglePin}
                aria-label={pinned ? 'Unpin sidebar' : 'Pin sidebar open'}
                title={pinned ? 'Unpin sidebar' : 'Pin sidebar open'}
              >
                {pinned ? <Pin size={16} /> : <PinOff size={16} />}
              </button>
            )}
            {onCollapse && (
              <button
                type='button'
                className={styles.sidebar__iconBtn}
                onClick={onCollapse}
                aria-label='Collapse sidebar'
                title='Collapse sidebar'
              >
                <X size={16} />
              </button>
            )}
          </div>
        )}
        <div
          className={styles.sidebar__branding}
          onClick={() => navigate('/')}
          title='Front page'
          role='button'
          tabIndex={0}
          onKeyDown={e => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              navigate('/');
            }
          }}
        >
          <div className={styles.sidebar__logo} aria-hidden>
            <BrandMark size={32} />
          </div>
          <div className={styles.sidebar__brandCopy}>
            <p className={styles.sidebar__title}>AI Powered Discussion Forum</p>
          </div>
        </div>
      </div>

      <nav className={styles.sidebar__nav} aria-label='Main navigation'>
        {navItems.map(item => (
          <NavLink
            key={item.path}
            title={collapsed ? item.label : undefined}
            to={item.path}
            className={({ isActive }) =>
              `${styles.sidebar__link} ${
                isActive
                  ? styles['sidebar__link--active']
                  : styles['sidebar__link--inactive']
              }`
            }
          >
            <item.icon size={20} className={styles.sidebar__icon} aria-hidden />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className={styles.sidebar__footer}>
        <button
          type='button'
          onClick={() => navigate('/questions/ask')}
          className={styles.sidebar__button}
          title='New question'
          aria-label='New question'
        >
          <Plus size={18} className={styles.sidebar__buttonIcon} />
          <span className={styles.sidebar__buttonText}>New question</span>
        </button>

        <div className={styles.sidebar__user}>
          <div className={styles.sidebar__profile}>
            <div className={styles.sidebar__avatar}>
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt=''
                  className={styles['sidebar__avatar-image']}
                  referrerPolicy='no-referrer'
                />
              ) : (
                `${user?.firstName?.[0] ?? ''}${user?.lastName?.[0] ?? ''}`
              )}
            </div>
            <div className={styles.sidebar__info}>
              <p className={styles.sidebar__name}>
                {user?.firstName} {user?.lastName}
              </p>
              <p className={styles.sidebar__role}>{roleLabel(user?.role)}</p>
            </div>
          </div>

          <button
            type='button'
            onClick={logout}
            className={styles.sidebar__logout}
            title='Sign out'
            aria-label='Sign out'
          >
            <LogOut size={18} className={styles.sidebar__logoutIcon} />
          </button>
        </div>
      </div>
    </aside>
  );
}
