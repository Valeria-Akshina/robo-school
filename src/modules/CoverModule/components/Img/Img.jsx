import styles from './style/index.module.css'
import ImgBlock from './assets/Img.png'

export const Img = () => {
    return(<>
    <img src={ImgBlock} className={styles.imgBlockTwo} alt="изображение на главный экран" />
    </>)
}