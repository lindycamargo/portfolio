import styles from './PostCard.module.css';

const PostCard = ({post}) => {
    return(
        <div className={styles.post}>
            <img src={`/assets/posts/${post.id}/capa.png`} alt={post.titulo} className={styles.capa}/>

            <h2 className={styles.titulo}>{post.titulo}</h2>

            <button className={styles.botaoler}>Ler mais</button>
        </div>
    )
}

export default PostCard