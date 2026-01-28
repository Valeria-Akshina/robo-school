import styles from './style/index.module.css'
import { TextCard } from './TextCard/TextCard'

export const GreyBlock = () => {
    return(<div className={styles.greyBlock}>
        <h1>Что вы получите после курса</h1>
        <div className={styles.greyBlockCard}>
            <TextCard 
                heading='Удостоверение' 
                subtext={['Дающее право преподавать робототехнику', <br key="br1" />, 
                    'для детей 6-12 лет в образовательных ', <br key="br1" />, 
                    'учреждениях']} 
            />
            <TextCard 
                heading='Знания' 
                subtext={['По основам разработки учебно-', <br key="br1" />, 
                    'методических комплексов', <br key="br1" />, 
                    ' по робототехнике и программированию']} 
            />
            <TextCard 
                heading='Практику' 
                subtext={['Возможность пройти практику', <br key="br1" />, 
                    ' по преподаванию робототехники на базе', <br key="br1" />, 
                    ' R:ED LAB (в оффлайн или онлайн формате)']} 
            />
        </div>
    </div>)
}