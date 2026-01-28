import { CoverModule } from "../../modules/CoverModule/CoverModule"
import { HeaderModule } from "../../modules/HeaderModule/HeaderModule"
import { InfoProduct } from "../../modules/InfoProduct/InfoProduct"

export const HomePage = () => {
  return(
    <>
    <HeaderModule></HeaderModule>
    <CoverModule></CoverModule>
    <InfoProduct></InfoProduct>
    </>
  )
}