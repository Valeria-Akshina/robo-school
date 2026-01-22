import logo from "../../assets/logo.png"
import styles from './style/index.module.css'

export const Logo = () => {
  return (<div className={styles.logo}>
    <img src={logo} alt="логотип компании" />
  </div>)
}