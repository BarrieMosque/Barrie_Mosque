import Image from 'next/image';
import Button3 from '../Shared/Buttons/Button3';
import styles from './home.module.scss';
import "@fontsource/amiri-quran/400.css";
const Slide = ({ src, heading, subheading, surahName, btnText, headingAs: HeadingTag = 'h1' }) => (
    <div className={styles.slideContainer}>
        <div className={styles.slideImageWrapper}>
            <Image
                src={src}
                alt={typeof heading === 'string' && heading ? heading : 'Barrie Mosque'}
                fill
                sizes="100vw"
                priority
                className={styles.slideImage}
            />
        </div>
        <div className={styles.slideOverlay}>
            <HeadingTag className={styles.slideHeading}>{heading}</HeadingTag>
            <p className={styles.slideSubheading}>{subheading}</p>
            <p className={styles.slideSubheading}>{surahName}</p>
            {btnText &&
                <Button3>{btnText}</Button3>
            }
        </div>
    </div>
);

export default Slide;
