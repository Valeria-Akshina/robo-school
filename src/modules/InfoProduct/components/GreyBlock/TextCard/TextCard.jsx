import styles from './style/index.module.css'

export const TextCard = (props) =>{
    return(<div className={styles.textCard}>
        <h2 className={styles.textCardH}>
            { props.heading }
        </h2>
        <span className={styles.textCardS}>
            { props.subtext }
        </span>
    </div>)
}