import styles from './style/index.module.css'
import logo from './assets/logo.png'
import { Button } from '../../../../UI/Button/Button'

export const BlockInfo = () => {
    return(<div className={styles.blockInfo}>
        <img className={styles.logo} src={logo} alt="логотип компании" />
        <span className={styles.blockInfoSpan}>
            Курсы повышения квалификации по робототехнике <br /> 
            для педагогов начальной школы
        </span>
        <Button></Button>
    </div>)
}