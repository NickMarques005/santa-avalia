
import { MyEvaluationsHeader } from "../components/MyEvaluationsHeader";
import styles from "./my-evaluations.module.css";

const MyEvalutationLayout = () => {

    return (
        <section className={styles.container}>
            <div className={styles.wrapper}>
                <MyEvaluationsHeader/>
            </div>
        </section>
    )
}

export default MyEvalutationLayout;