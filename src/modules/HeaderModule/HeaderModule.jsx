import { Logo } from '../../components/Logo/Logo'
import { Phone } from '../../components/Phone/Phone'
import { Navigation } from './components/Navigation/Navigation'
import styles from './style/index.module.css'

export const HeaderModule = () => {
  return(<div className={styles.header}>
    <Logo></Logo>
    <Navigation></Navigation>
    <Phone></Phone>
  </div>)
}