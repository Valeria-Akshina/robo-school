import { Logo } from '../../components/Logo/Logo'
import { Phone } from '../../components/Phone/Phone'
import { Navigation } from './components/Navigation/Navigation'

export const HeaderModule = () => {
  return(<div>
    <Logo></Logo>
    <Navigation></Navigation>
    <Phone></Phone>
  </div>)
}