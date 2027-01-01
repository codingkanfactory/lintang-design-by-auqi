import React from 'react';
import { ArrowRight, ArrowSquareOut, GithubLogo, Star } from '@phosphor-icons/react';
import { Button, SectionHead } from './components';
import { Reveal } from './motion';
import './about.css';

/* Halaman About (2.7.0): hanya nama, produk, dan GitHub,
   sesuai koreksi Muhammad. Data lain tidak ditampilkan. */
export function About({ nav }: { nav: (id: string) => void }) {
  return (<>
    <SectionHead overline="About" title="Muhammad Abdurrahman As-Syauqi"
      lead="Pembuat LINTANG Design System." />

    <Reveal>
      <section className="about-hero card" aria-label="Tentang Muhammad">
        <div className="about-id">
          <div>
            <h2>Muhammad Abdurrahman As-Syauqi</h2>
            <p className="small">Nama</p>
          </div>
        </div>

        <div className="about-block">
          <h3><Star size={20} weight="duotone" aria-hidden /> Produk</h3>
          <p><strong>LINTANG Design System</strong> — sistem desain bertema ROUND:
            token semantik, 1.512 ikon Phosphor, komponen produksi, dashboard,
            dan motion morph. Satu array terpadu: [ design, sistem, deploy ].</p>
          <div className="row" style={{ marginTop: 14 }}>
            <Button icon={<ArrowRight size={17} weight="bold" />} onClick={() => nav('overview')}
              data-testid="about-ke-dashboard">Buka Dashboard</Button>
            <Button variant="outline" onClick={() => nav('filosofi-logo')}
              data-testid="about-ke-filosofi">Filosofi Logo</Button>
          </div>
        </div>

        <div className="about-block">
          <h3><GithubLogo size={20} weight="fill" aria-hidden /> GitHub</h3>
          <p>
            <a href="https://github.com/codingkanfactory" target="_blank" rel="noreferrer">
              github.com/codingkanfactory <ArrowSquareOut size={15} aria-hidden />
            </a>
            <br />
            <span className="small">Repo produknya:{' '}
              <a href="https://github.com/codingkanfactory/lintang-design-by-auqi" target="_blank" rel="noreferrer">
                lintang-design-by-auqi
              </a>
            </span>
          </p>
        </div>
      </section>
    </Reveal>
  </>);
}
