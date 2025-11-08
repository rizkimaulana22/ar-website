"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Microscope, Globe, Zap, QrCode, Sparkles } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-md">
              <Zap className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl text-foreground">IPAS AR</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="#features"
              className="text-muted-foreground hover:text-foreground transition font-medium text-sm"
            >
              Fitur
            </Link>
            <Link
              href="#modules"
              className="text-muted-foreground hover:text-foreground transition font-medium text-sm"
            >
              Modul
            </Link>
            <Link href="#about" className="text-muted-foreground hover:text-foreground transition font-medium text-sm">
              Tentang
            </Link>
          </div>
          <Link href="/dashboard">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-md">Mulai Belajar</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-muted text-primary px-4 py-2 rounded-full mb-6 font-semibold text-sm">
              <Sparkles className="w-4 h-4" />
              Teknologi AR Terdepan
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
              Pembelajaran IPAS dengan{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Augmented Reality
              </span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed text-pretty">
              Rancang bangun Augmented Reality interaktif untuk meningkatkan pemahaman konsep abstrak IPAS siswa SMP.
              Visualisasi 3D, pembelajaran interaktif, dan QR Code untuk pengalaman belajar yang tak terlupakan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/dashboard">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto shadow-md"
                >
                  Jelajahi Sekarang <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/ar-viewer">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-border text-foreground hover:bg-muted w-full sm:w-auto bg-card"
                >
                  <QrCode className="mr-2 w-5 h-5" /> Scan QR Code
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-3xl blur-3xl"></div>
            <div className="relative bg-card rounded-3xl p-8 shadow-lg border border-border">
              <div className="aspect-square bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <Microscope className="w-24 h-24 text-primary mx-auto mb-4" />
                  <p className="text-muted-foreground font-semibold">Visualisasi 3D Interaktif</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-muted/30 py-20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Fitur Unggulan</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Teknologi terdepan untuk pengalaman pembelajaran yang immersive dan interaktif
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Microscope,
                title: "Visualisasi 3D",
                description: "Lihat konsep IPA dalam bentuk 3D interaktif yang dapat diputar dan diperbesar",
              },
              {
                icon: Globe,
                title: "Pembelajaran IPS",
                description: "Jelajahi bangunan bersejarah Indonesia dan dunia dengan detail yang menakjubkan",
              },
              {
                icon: QrCode,
                title: "QR Code AR",
                description: "Scan QR Code untuk menampilkan objek AR langsung di kamera perangkat Anda",
              },
            ].map((feature, idx) => (
              <Card key={idx} className="p-8 border-border hover:shadow-md transition group bg-card">
                <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section id="modules" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Modul Pembelajaran</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Pilih modul yang sesuai dengan kebutuhan pembelajaran Anda
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <Link href="/modules/ipa">
              <Card className="p-8 border-border hover:shadow-lg transition cursor-pointer h-full group bg-card">
                <div className="bg-primary/5 rounded-xl p-6 mb-6 group-hover:scale-105 transition">
                  <Microscope className="w-16 h-16 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">IPA (Ilmu Pengetahuan Alam)</h3>
                <p className="text-muted-foreground mb-4">
                  Pelajari konsep-konsep IPA dengan visualisasi 3D interaktif. Dari struktur atom hingga sistem tubuh
                  manusia.
                </p>
                <div className="flex items-center text-primary font-semibold group-hover:gap-2 transition-all">
                  Mulai Belajar <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </Card>
            </Link>
            <Link href="/modules/ips">
              <Card className="p-8 border-border hover:shadow-lg transition cursor-pointer h-full group bg-card">
                <div className="bg-secondary/5 rounded-xl p-6 mb-6 group-hover:scale-105 transition">
                  <Globe className="w-16 h-16 text-secondary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">IPS (Ilmu Pengetahuan Sosial)</h3>
                <p className="text-muted-foreground mb-4">
                  Jelajahi sejarah dan budaya Indonesia serta bangunan bersejarah dunia dengan teknologi AR.
                </p>
                <div className="flex items-center text-secondary font-semibold group-hover:gap-2 transition-all">
                  Mulai Belajar <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-muted/30 py-16 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { label: "Siswa Aktif", value: "5,000+" },
              { label: "Modul Pembelajaran", value: "50+" },
              { label: "Objek 3D", value: "200+" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary to-secondary py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-primary-foreground mb-6">Siap untuk Belajar?</h2>
          <p className="text-lg text-primary-foreground/90 mb-8">
            Mulai perjalanan pembelajaran interaktif Anda sekarang juga dengan teknologi AR terdepan.
          </p>
          <Link href="/dashboard">
            <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-lg">
              Masuk ke Dashboard <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-primary-foreground py-12 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5" />
                </div>
                <span className="font-bold text-lg">IPAS AR</span>
              </div>
              <p className="text-primary-foreground/70">Pembelajaran interaktif untuk masa depan</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Produk</h4>
              <ul className="space-y-2 text-primary-foreground/70">
                <li>
                  <Link href="/modules/ipa" className="hover:text-primary-foreground transition">
                    Modul IPA
                  </Link>
                </li>
                <li>
                  <Link href="/modules/ips" className="hover:text-primary-foreground transition">
                    Modul IPS
                  </Link>
                </li>
                <li>
                  <Link href="/ar-viewer" className="hover:text-primary-foreground transition">
                    AR Viewer
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Tentang</h4>
              <ul className="space-y-2 text-primary-foreground/70">
                <li>
                  <a href="#" className="hover:text-primary-foreground transition">
                    Tentang Kami
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition">
                    Kontak
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition">
                    Kebijakan
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Kontak</h4>
              <p className="text-primary-foreground/70">Email: info@ipas-ar.edu</p>
              <p className="text-primary-foreground/70">Telepon: +62 XXX XXXX XXXX</p>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 pt-8 text-center text-primary-foreground/70">
            <p>&copy; 2025 IPAS AR. Semua hak dilindungi.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
