import styles from './style/index.module.css'

export const InfoCard = (props) => {
    return(<div className={styles.InfoCardBlock}>
        <h1 className={styles.InfoCardBlockNum}>
            { props.number }
        </h1>
        <span className={styles.InfoCardBlockText}>
            { props.text }
        </span>
    </div>)
}