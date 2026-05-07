import React from 'react';
import styles from './BaseLoaderBox.module.scss';
import type { BaseLoaderBoxProps } from './types';
import BaseLoader from '../BaseLoader/BaseLoader';

const BaseLoaderBox: React.FC<BaseLoaderBoxProps> = ({
    showLabel = true,
    label = 'Carregando',
    size = 40,
    color = '#e23a3a',
    variant = 'default',
    labelFontSize = 16,
}) => {
    const labelColor = variant === 'white' ? '#fff' : '#777';

    return (
        <div className={styles.loaderBox}>
            <BaseLoader
                size={size}
                color={color}
                showLabel={showLabel}
                label={label}
                labelColor={labelColor}
                labelFontSize={labelFontSize}
            />
        </div>
    );
};

export default BaseLoaderBox;