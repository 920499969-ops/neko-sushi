import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SectionTitle from '../components/ui/SectionTitle';
import CatIcon from '../components/interactive/CatIcon';
import { seats } from '../data/seats';
import { dishes } from '../data/dishes';
import type { Reservation } from '../types/reservation';
import styles from './ReservePage.module.css';

function generateId() {
  return 'RES-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase();
}

export default function ReservePage() {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    surname: '',
    gender: '' as '' | 'male' | 'female' | 'other',
    phone: '',
    date: '',
    time: '',
    guestCount: 2,
    selectedSeats: [] as string[],
    selectedDishes: [] as string[],
    notes: '',
  });

  const handleChange = (field: string, value: string | number | string[]) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const toggleSeat = (id: string) => {
    setForm(prev => ({
      ...prev,
      selectedSeats: prev.selectedSeats.includes(id)
        ? prev.selectedSeats.filter(s => s !== id)
        : [...prev.selectedSeats, id],
    }));
  };

  const toggleDish = (id: string) => {
    setForm(prev => ({
      ...prev,
      selectedDishes: prev.selectedDishes.includes(id)
        ? prev.selectedDishes.filter(d => d !== id)
        : [...prev.selectedDishes, id],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const reservation: Reservation = {
      id: generateId(),
      surname: form.surname,
      gender: form.gender || 'other',
      phone: form.phone,
      date: form.date,
      time: form.time,
      guestCount: form.guestCount,
      seats: form.selectedSeats,
      dishes: form.selectedDishes,
      notes: form.notes,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };
    const existing = JSON.parse(localStorage.getItem('neko-reservations') || '[]');
    existing.push(reservation);
    localStorage.setItem('neko-reservations', JSON.stringify(existing));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className={styles.page}>
        <div className={styles.success}>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          >
            <CatIcon variant="full" size="lg" interactive />
          </motion.div>
          <h2>预约成功！</h2>
          <p>我们已收到您的预约，稍后会通过短信确认。</p>
          <p className={styles.successNote}>如有疑问请致电：+86 21-5432-1098</p>
        </div>
      </div>
    );
  }

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className={styles.page}>
      <SectionTitle title="预约座位与菜品" subtitle="Neko Sushi Reservation" />
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.formGrid}>
          <div className={styles.field}>
            <label className={styles.label}>姓氏 *</label>
            <input
              className={styles.input}
              type="text"
              required
              placeholder="例：张"
              value={form.surname}
              onChange={e => handleChange('surname', e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>性别</label>
            <div className={styles.genderGroup}>
              {[
                { val: 'male', label: '男' },
                { val: 'female', label: '女' },
                { val: 'other', label: '其他' },
              ].map(g => (
                <button
                  key={g.val}
                  type="button"
                  className={`${styles.genderBtn} ${form.gender === g.val ? styles.genderActive : ''}`}
                  onClick={() => handleChange('gender', g.val)}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>手机号码 *</label>
            <input
              className={styles.input}
              type="tel"
              required
              placeholder="例：13800138000"
              value={form.phone}
              onChange={e => handleChange('phone', e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>用餐人数 *</label>
            <input
              className={styles.input}
              type="number"
              min="1"
              max="20"
              required
              value={form.guestCount}
              onChange={e => handleChange('guestCount', parseInt(e.target.value))}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>日期 *</label>
            <input
              className={styles.input}
              type="date"
              required
              min={today}
              value={form.date}
              onChange={e => handleChange('date', e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>时间 *</label>
            <select
              className={styles.input}
              required
              value={form.time}
              onChange={e => handleChange('time', e.target.value)}
            >
              <option value="">选择时间</option>
              <option value="11:30">11:30</option>
              <option value="12:00">12:00</option>
              <option value="12:30">12:30</option>
              <option value="13:00">13:00</option>
              <option value="17:30">17:30</option>
              <option value="18:00">18:00</option>
              <option value="18:30">18:30</option>
              <option value="19:00">19:00</option>
              <option value="19:30">19:30</option>
              <option value="20:00">20:00</option>
            </select>
          </div>
        </div>

        <div className={styles.sectionBlock}>
          <h3 className={styles.sectionLabel}>选择座位（可多选）</h3>
          <div className={styles.seatGrid}>
            {seats.map(seat => (
              <button
                key={seat.id}
                type="button"
                className={`${styles.seatCard} ${form.selectedSeats.includes(seat.id) ? styles.seatActive : ''}`}
                onClick={() => toggleSeat(seat.id)}
              >
                <span className={styles.seatName}>{seat.label}</span>
                <span className={styles.seatArea}>{seat.area}</span>
                <span className={styles.seatCap}>{seat.capacity}位</span>
                <span className={styles.seatDesc}>{seat.description}</span>
              </button>
            ))}
          </div>
        </div>

        <div className={styles.sectionBlock}>
          <h3 className={styles.sectionLabel}>预选菜品（可选）</h3>
          <div className={styles.dishPickGrid}>
            {dishes.filter(d => d.isRecommended).map(dish => (
              <button
                key={dish.id}
                type="button"
                className={`${styles.dishPick} ${form.selectedDishes.includes(dish.id) ? styles.dishPickActive : ''}`}
                onClick={() => toggleDish(dish.id)}
              >
                <span className={styles.dishPickName}>{t(dish.nameKey)}</span>
                <span className={styles.dishPickPrice}>¥{dish.sizes[0].price}</span>
              </button>
            ))}
          </div>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>备注</label>
          <textarea
            className={styles.textarea}
            placeholder="特殊需求、过敏信息等…"
            value={form.notes}
            onChange={e => handleChange('notes', e.target.value)}
            rows={3}
          />
        </div>

        <motion.button
          type="submit"
          className={styles.submit}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          确认预约
        </motion.button>
      </form>
    </div>
  );
}
