import styles from './Banner.module.css'
import minhaFoto from '../../assets/perfil.jpg'
import circuloColorido from '../../assets/circulo_colorido.png'

const Banner = () => {
    return(
        <div className={styles.banner}>
            <div>
                <h1 className={styles.titulo}>Olá, Mundo!</h1>
                <p className={styles.paragrafo}>
                    Boas vindas ao meu Portfólio. Meu nome é Lindsay, aluna do SESI/SENAI e estou aprendendo react!
                </p>
            </div>

            <div className={styles.imagens}>
                <img
                    className={styles.circuloColorido}
                    src={circuloColorido} alt="Círculo colorido" />
                <img
                    className={styles.minhaFoto}
                    src={minhaFoto} alt="Foto de perfil" />
            </div>
        </div>
)
}

export default Banner