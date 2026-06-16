import PostModelo from "../../Componentes/PostModelo/PostModule"
import fotoCapa from '../../assets/sobre_mim_capa.png'
import minhaFoto from '../../assets/perfil.jpg'
import styles from './SobreMim.module.css'

const SobreMim = () => {
  return(
    <PostModelo
    fotoCapa={fotoCapa}
    titulo="Sobre mim"
    >
        <h3 className={styles.subtitulo}>Olá, eu sou a Lindsay!</h3>

        <img src={minhaFoto} alt="Minha foto" className={styles.fotoSobreMim} />
        <p className={styles.paragrafo}>
            Olá, eu sou a Lindsay, uma desenvolvedora front-end apaixonada 
            por criar experiências digitais incríveis. Desde jovem, sempre
            fui fascinada por tecnologia e design, o que me levou a seguir uma 
            carreira na área de desenvolvimento web. Com habilidades em HTML,
            CSS, JavaScript e React, estou constantemente buscando aprender novas 
            tecnologias e aprimorar minhas habilidades para entregar projetos
            de alta qualidade. Além disso, sou uma pessoa criativa, detalhista e 
            comprometida com a excelência em tudo o que faço. Estou animada para 
            compartilhar meu trabalho e contribuir para a comunidade de desenvolvimento web.
        </p>

        <p className={styles.paragrafo}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem et optio, 
          eius unde necessitatibus tenetur non. Sit consectetur quae quis exercitationem 
          provident obcaecati asperiores animi itaque accusantium, explicabo maxime officiis.
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet numquam 
          aspernatur eius esse porro harum veniam praesentium, similique nesciunt sit 
          odit facere quibusdam vitae deleniti repellat maxime atque sequi iste.
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Impedit explicabo, 
          vel sapiente maiores possimus ipsa quos doloribus sint inventore quisquam 
          voluptatem sit cum laudantium dolor omnis ut assumenda similique. Voluptatum.
        </p>

        <p className={styles.paragrafo}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem et optio, 
          eius unde necessitatibus tenetur non. Sit consectetur quae quis exercitationem 
          provident obcaecati asperiores animi itaque accusantium, explicabo maxime officiis.
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet numquam 
          aspernatur eius esse porro harum veniam praesentium, similique nesciunt sit 
          odit facere quibusdam vitae deleniti repellat maxime atque sequi iste.
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Impedit explicabo, 
          vel sapiente maiores possimus ipsa quos doloribus sint inventore quisquam 
          voluptatem sit cum laudantium dolor omnis ut assumenda similique. Voluptatum.
        </p>
    </PostModelo>
  )
}

export default SobreMim