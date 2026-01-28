import { InfoCard } from './InfoCard/InfoCard'
import styles from './style/index.module.css'

export const WhiteBlock = () => {
    return(<div className={styles.BlockColomn}>
        <span className={styles.BlockColomnInfo}>
            <b>Robo School –</b> учреждение для формирования кадрового <br />
            педагогического резерва в сфере робототехники <br />
            и программирования
        </span>
        <div className={styles.BlockColomnProps}>
            <InfoCard 
                number='10' 
                text={<>УМК по различным <br /> направлениям по робототехнике</>} 
            />
            <InfoCard 
                number='20' 
                text={<>Школ, в которых запущена <br /> робототехника</>} 
            />
            <InfoCard 
                number='100' 
                text={<>Педагогов прошедших курсы <br /> повышения квалификации</>}  
            />
            <InfoCard 
                number='10 000' 
                text={<>Обученных детей на базе <br /> собственных центров</>} 
            />
        </div>
    </div>)
}