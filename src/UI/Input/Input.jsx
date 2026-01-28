import styles from './style/index.module.css'

export const Input = () => {
    return(<div className={styles.form-container}>
                <form>
                    <input 
                        type="text" 
                        className={styles.form-input} 
                        name="firstName" 
                        placeholder="Имя" 
                    />
                    <input 
                        type="tel" 
                        className={styles.form-input} 
                        name="phone" 
                        placeholder="Телефон" 
                    />
                    <input 
                        type="email" 
                        className={styles.form-input} 
                        name="email" 
                        placeholder="Email" 
                    />
                    <button type="submit" className={styles.submit-button}>
                        Отправить
                    </button>
                </form>
            </div>
    )
}