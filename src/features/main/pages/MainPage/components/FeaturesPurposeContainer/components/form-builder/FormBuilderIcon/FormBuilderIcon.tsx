import { useRef } from 'react';
import styles from './FormBuilderIcon.module.scss';
import images from '@/shared/utils/ui/images/images';

const FormBuilderIcon = () => {
    const ref = useRef<HTMLDivElement>(null);

    return (
        <div ref={ref} className={styles.iconWrapper}>
            <img src={images.main_images.icons.main_page_form_builder_icon} alt="Form Builder Icon" className={styles.formBuilderIcon} />
        </div>
    );
};

export default FormBuilderIcon;