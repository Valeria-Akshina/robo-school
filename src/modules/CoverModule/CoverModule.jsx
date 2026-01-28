import { BlockInfo } from './components/BlockInfo/BlockInfo.jsx'
import { Img } from './components/Img/Img.jsx'
import styles from './style/index.module.css'

export const CoverModule = () => {
    return (<div className={styles.coverModule}>
        <BlockInfo/>
        <Img/>
    </div>)
}