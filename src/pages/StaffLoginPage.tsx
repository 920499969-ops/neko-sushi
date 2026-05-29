import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionTitle from '../components/ui/SectionTitle';
import CatIcon from '../components/interactive/CatIcon';
import type { StaffAccount } from '../types/reservation';
import styles from './StaffLoginPage.module.css';

function getStaff(): StaffAccount[] {
  return JSON.parse(localStorage.getItem('neko-staff') || '[]');
}

function saveStaff(accounts: StaffAccount[]) {
  localStorage.setItem('neko-staff', JSON.stringify(accounts));
}

export default function StaffLoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const staff = getStaff();
    const user = staff.find(s => s.phone === phone && s.password === password);
    if (!user) {
      setError('手机号或密码错误');
      return;
    }
    sessionStorage.setItem('neko-staff-session', JSON.stringify(user));
    navigate('/staff/dashboard');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!phone || !password || !name) {
      setError('请填写所有字段');
      return;
    }
    if (!/^1[3-9]\d{9}$/.test(phone)) {
      setError('请输入有效手机号');
      return;
    }
    if (password.length < 6) {
      setError('密码至少6位');
      return;
    }

    const staff = getStaff();
    if (staff.find(s => s.phone === phone)) {
      setError('该手机号已注册');
      return;
    }

    const account: StaffAccount = {
      id: 'STF-' + Date.now().toString(36).toUpperCase(),
      phone,
      password,
      name,
      role: 'staff',
      createdAt: new Date().toISOString(),
    };
    staff.push(account);
    saveStaff(staff);
    setSuccess('注册成功！请登录');
    setMode('login');
    setPassword('');
    setName('');
  };

  return (
    <div className={styles.page}>
      <SectionTitle title="工作人员登录" subtitle="Staff Portal" />

      <div className={styles.card}>
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${mode === 'login' ? styles.tabActive : ''}`}
            onClick={() => { setMode('login'); setError(''); setSuccess(''); }}
          >
            登录
          </button>
          <button
            className={`${styles.tab} ${mode === 'register' ? styles.tabActive : ''}`}
            onClick={() => { setMode('register'); setError(''); setSuccess(''); }}
          >
            注册
          </button>
        </div>

        <form className={styles.form} onSubmit={mode === 'login' ? handleLogin : handleRegister}>
          {mode === 'register' && (
            <div className={styles.field}>
              <label className={styles.label}>姓名</label>
              <input
                className={styles.input}
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="例：田中 诚"
              />
            </div>
          )}

          <div className={styles.field}>
            <label className={styles.label}>手机号码</label>
            <input
              className={styles.input}
              type="tel"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              placeholder="例：13800138000"
              required
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>密码</label>
            <input
              className={styles.input}
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder={mode === 'register' ? '至少6位密码' : '输入密码'}
              required
            />
          </div>

          {error && <p className={styles.error}>{error}</p>}
          {success && <p className={styles.successMsg}>{success}</p>}

          <motion.button
            type="submit"
            className={styles.submit}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {mode === 'login' ? '登录' : '注册'}
          </motion.button>
        </form>

        <div className={styles.mascot}>
          <CatIcon variant="face" size="md" interactive />
        </div>
      </div>
    </div>
  );
}
