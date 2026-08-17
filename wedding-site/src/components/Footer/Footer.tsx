import { Monogram } from '../Monogram/Monogram';
import { LotusMotif } from '../LotusMotif/LotusMotif';
import type { WeddingData } from '../../types/wedding';
import '../Footer.css';

interface FooterProps {
  data: WeddingData;
}

export function Footer({ data }: FooterProps) {
  return (
    <footer className="footer">
      <LotusMotif className="footer__lotus footer__lotus--left" size={110} flip />
      <LotusMotif className="footer__lotus footer__lotus--right" size={110} flip/>
      <Monogram size={48} className="footer__monogram" />
      <p className="footer__names">
        {data.couple.groom.personName} &amp; {data.couple.bride.personName}
      </p>
      <p className="footer__hashtag">{data.hashtag}</p>
      <p className="footer__note">With love and gratitude for being part of our journey.</p>
    </footer>
  );
}
