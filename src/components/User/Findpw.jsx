import styles from "./Findpw.module.css";
import commonStyles from "./../../Common.module.css";
import axios from 'axios';
import React from 'react';
import { useState } from 'react';

function Findpw() {
  const [userId, setUserId] = useState('');
  const [userEmail, setUserEmail] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();

    const url = `https://port-0-petmilyreal-1272llwrbm1kq.sel5.cloudtype.app/api/rsuser/Findpw/${userId}`;
    const data = {
      user_id: userId,
      user_email: userEmail
    };

    axios.post(url, data).
    then((response) => {
      alert(response.data);
    }).
    catch((error) => {
      alert(error.response?.data || "비밀번호 전송에 실패했습니다. 입력 정보를 확인하고 다시 시도해 주세요.");
    });
  };

  return (
    <div className={styles["Findpw"]}>
            <div className={commonStyles["cateTitle"]}>
                <h1>비밀번호찾기</h1>
            </div>

            <div className={styles["find_PW"]}>
                <form method="post" onSubmit={onSubmit} id="findPW-form">
                    <input value={userId} onChange={(e) => setUserId(e.target.value)} type="text" className={styles["findpwbox"]} name="userId" placeholder="아이디" />
                    <input value={userEmail} onChange={(e) => setUserEmail(e.target.value)} type="email" className={styles["findpwbox"]} name="userEmail" placeholder="이메일" />
                    <input type="submit" className={styles["findBtn"]} value="비밀번호찾기" />
                </form>
            </div>
        </div>);

};

export default Findpw;