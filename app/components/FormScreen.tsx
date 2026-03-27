import { useState } from "react";
import * as commonStyles from "../styles/page.css";
import * as styles from "./FormScreen.css";
import { UserData } from "../page";

interface FormScreenProps {
  onSubmit: (data: UserData) => void;
}

export default function FormScreen({ onSubmit }: FormScreenProps) {
  const [name, setName] = useState("");
  const [gender, setGender] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);

  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    setPhone(val);
  };

  const handleCheckAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setPrivacyConsent(checked);
    setMarketingConsent(checked);
  };

  const isAllChecked = privacyConsent && marketingConsent;

  const validateAndSubmit = () => {
    const newErrors: Record<string, boolean> = {};

    if (!name || !gender || !age || !phone || !email || !privacyConsent) {
      newErrors.empty = true;
    }

    if (phone.length !== 11 || !phone.startsWith("010")) {
      newErrors.phone = true;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      newErrors.email = true;
    }

    setErrors(newErrors);

    // Stop if there are errors (we also check if 'empty' is true inside the conditions but only show global error if field is really empty)
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    onSubmit({
      name,
      gender,
      age,
      phone,
      email,
      privacyConsent,
      marketingConsent,
    });
  };

  return (
    <div className={styles.formContainer}>
      <h1 className={commonStyles.title}>나의 지구식단러 레벨은? 🍽️🌍</h1>
      <p className={commonStyles.description}>
        나는 레벨 몇의 지구식단러일까?<br />
        간단한 설문으로 나의 식탁 캐릭터를 알아보세요!
      </p>

      <div className={styles.inputGroup}>
        <label className={styles.label}>이름</label>
        <input
          type="text"
          className={styles.input}
          placeholder="홍길동"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className={styles.rowGroup}>
        <div className={`${styles.inputGroup} ${styles.rowInput}`}>
          <label className={styles.label}>성별</label>
          <select
            className={styles.input}
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="">선택</option>
            <option value="남">남</option>
            <option value="여">여</option>
            <option value="해당없음">해당없음</option>
          </select>
        </div>
        <div className={`${styles.inputGroup} ${styles.rowInput}`}>
          <label className={styles.label}>연령</label>
          <select
            className={styles.input}
            value={age}
            onChange={(e) => setAge(e.target.value)}
          >
            <option value="">선택</option>
            <option value="10대">10대</option>
            <option value="20대">20대</option>
            <option value="30대">30대</option>
            <option value="40대">40대</option>
            <option value="50대">50대</option>
            <option value="60대 이상">60대 이상</option>
          </select>
        </div>
      </div>

      <div className={styles.inputGroup}>
        <label className={styles.label}>연락처</label>
        <input
          type="tel"
          className={`${styles.input} ${errors.phone ? styles.inputError : ""}`}
          placeholder="01012345678 (숫자만 11자리 입력)"
          maxLength={11}
          value={phone}
          onChange={handlePhoneChange}
        />
        {errors.phone && (
          <div className={styles.errorText}>
            010으로 시작하는 11자리 숫자를 입력해 주세요.
          </div>
        )}
      </div>

      <div className={styles.inputGroup}>
        <label className={styles.label}>이메일</label>
        <input
          type="email"
          className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
          placeholder="example@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors.email && (
          <div className={styles.errorText}>
            올바른 이메일 주소 형식이 아닙니다. (예: abc@gmail.com)
          </div>
        )}
      </div>

      <div className={`${styles.checkboxGroup} ${styles.checkAllGroup}`}>
        <input
          type="checkbox"
          id="check-all-consent"
          checked={isAllChecked}
          onChange={handleCheckAll}
        />
        <label htmlFor="check-all-consent" className={styles.checkAllLabel}>
          약관 전체 동의
        </label>
      </div>
      <div className={styles.checkboxGroup}>
        <input
          type="checkbox"
          id="privacy-consent"
          checked={privacyConsent}
          onChange={(e) => setPrivacyConsent(e.target.checked)}
        />
        <label htmlFor="privacy-consent" className={styles.checkboxLabel}>
          [필수] <a href="https://campaign.forourclimate.org/festa_agreement1" target="_blank" rel="noreferrer" className={styles.link}>개인정보수집이용동의</a>
        </label>
      </div>
      <div className={styles.checkboxGroup}>
        <input
          type="checkbox"
          id="marketing-consent"
          checked={marketingConsent}
          onChange={(e) => setMarketingConsent(e.target.checked)}
        />
        <label htmlFor="marketing-consent" className={styles.checkboxLabel}>
          [선택] <a href="https://campaign.forourclimate.org/festa_agreement2" target="_blank" rel="noreferrer" className={styles.link}>캠페인 및 기후솔루션 활동 수신동의</a>
        </label>
      </div>

      {errors.empty && (
        <div className={styles.emptyErrorText}>
          모든 빈칸을 채우고 필수 항목에 동의해 주세요.
        </div>
      )}

      <button type="button" className={commonStyles.btn} onClick={validateAndSubmit}>
        테스트 시작하기
      </button>
    </div>
  );
}
