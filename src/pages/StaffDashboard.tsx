import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SectionTitle from '../components/ui/SectionTitle';
import { seats } from '../data/seats';
import { dishes } from '../data/dishes';
import type { Reservation, StaffAccount } from '../types/reservation';
import styles from './StaffDashboard.module.css';

function getReservations(): Reservation[] {
  return JSON.parse(localStorage.getItem('neko-reservations') || '[]');
}

export default function StaffDashboard() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [staff, setStaff] = useState<StaffAccount | null>(null);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [filter, setFilter] = useState<'all' | 'confirmed' | 'pending' | 'cancelled'>('all');

  useEffect(() => {
    const session = sessionStorage.getItem('neko-staff-session');
    if (!session) { navigate('/staff'); return; }
    setStaff(JSON.parse(session));
    setReservations(getReservations());
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem('neko-staff-session');
    navigate('/staff');
  };

  const updateStatus = (id: string, status: 'confirmed' | 'cancelled') => {
    const updated = reservations.map(r => r.id === id ? { ...r, status } : r);
    setReservations(updated);
    localStorage.setItem('neko-reservations', JSON.stringify(updated));
  };

  const filtered = filter === 'all'
    ? reservations
    : reservations.filter(r => r.status === filter);

  const findSeat = (id: string) => seats.find(s => s.id === id);
  const findDish = (id: string) => dishes.find(d => d.id === id);

  if (!staff) return null;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <SectionTitle title="预约管理" subtitle={`欢迎回来，${staff.name}`} />
        <button className={styles.logout} onClick={handleLogout}>退出登录</button>
      </div>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statNum}>{reservations.length}</span>
          <span className={styles.statLabel}>总预约</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statNum}>{reservations.filter(r => r.status === 'confirmed').length}</span>
          <span className={styles.statLabel}>已确认</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statNum}>{reservations.filter(r => r.status === 'pending').length}</span>
          <span className={styles.statLabel}>待处理</span>
        </div>
      </div>

      <div className={styles.filterBar}>
        {(['all', 'confirmed', 'pending', 'cancelled'] as const).map(f => (
          <button
            key={f}
            className={`${styles.filterBtn} ${filter === f ? styles.filterActive : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? '全部' : f === 'confirmed' ? '已确认' : f === 'pending' ? '待处理' : '已取消'}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className={styles.empty}>暂无预约记录</p>
      ) : (
        <div className={styles.list}>
          {filtered.map(res => (
            <div key={res.id} className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.resId}>{res.id}</span>
                <span className={`${styles.status} ${styles[`status${res.status.charAt(0).toUpperCase() + res.status.slice(1)}`]}`}>
                  {res.status === 'confirmed' ? '已确认' : res.status === 'pending' ? '待处理' : '已取消'}
                </span>
              </div>
              <div className={styles.cardBody}>
                <div className={styles.row}>
                  <span className={styles.key}>客人</span>
                  <span>{res.surname} ({res.gender === 'male' ? '男' : res.gender === 'female' ? '女' : '其他'})</span>
                </div>
                <div className={styles.row}>
                  <span className={styles.key}>电话</span>
                  <span>{res.phone}</span>
                </div>
                <div className={styles.row}>
                  <span className={styles.key}>时间</span>
                  <span>{res.date} {res.time} · {res.guestCount}位</span>
                </div>
                <div className={styles.row}>
                  <span className={styles.key}>座位</span>
                  <span>
                    {res.seats.map(s => findSeat(s)?.label || s).join(', ') || '未选择'}
                  </span>
                </div>
                {res.dishes.length > 0 && (
                  <div className={styles.row}>
                    <span className={styles.key}>预选菜品</span>
                    <span>
                      {res.dishes.map(d => t(findDish(d)?.nameKey || d)).join(', ')}
                    </span>
                  </div>
                )}
                {res.notes && (
                  <div className={styles.row}>
                    <span className={styles.key}>备注</span>
                    <span>{res.notes}</span>
                  </div>
                )}
              </div>
              <div className={styles.cardActions}>
                {res.status !== 'confirmed' && (
                  <button className={styles.confirmBtn} onClick={() => updateStatus(res.id, 'confirmed')}>
                    确认
                  </button>
                )}
                {res.status !== 'cancelled' && (
                  <button className={styles.cancelBtn} onClick={() => updateStatus(res.id, 'cancelled')}>
                    取消
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
