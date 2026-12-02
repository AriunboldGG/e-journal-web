import {
  PackagePlus,
  ShoppingCart,
  Store,
  Split,
  CreditCard,
  RotateCcw,
  HandCoins,
  Handshake,
  Receipt,
  ArrowLeftRight,
  Truck,
  BarChart3,
  FileDown,
  ClipboardCheck,
  Settings2,
  Building2,
  UserCog,
  Activity,
  Bell,
  CalendarSearch,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";

export const features = [
  { icon: PackagePlus, title: "Бараа бүртгэл", text: "Нэг төрлийн бараанаас өнгө, размер, тоо ширхэгээр нь хэдийг ч бүртгэнэ." },
  { icon: ShoppingCart, title: "Бараа зарах", text: "Нэр эсвэл кодоор хайж сагсална. Зарах үнийг тухай бүрт өөрчилж болно." },
  { icon: Store, title: "Онлайн ба дэлгүүр", text: "Борлуулалтын төрлөө сонгоно. Онлайн борлуулалт хүргэлт рүү автоматаар орно." },
  { icon: Split, title: "Хосолсон төлбөр", text: "Хэд хэдэн төлбөрийн хэлбэр сонгож, төлөх дүнг хувааж оруулна." },
  { icon: CreditCard, title: "Төлбөрийн хэрэгсэл", text: "Pocket, Storepay гэх мэт дэлгүүртээ тохирсон хэрэгслийг нэмж, хасна." },
  { icon: RotateCcw, title: "Буцаалт", text: "Дэлгүүрээс зарсан болон хүргэлтээр тулгасан бараанаас нэр, кодоор хайж буцаана." },
  { icon: HandCoins, title: "Авлага", text: "Зээлээр зарсан бараа зээлдэгчийн мэдээлэлтэй автоматаар бүртгэгдэнэ." },
  { icon: Handshake, title: "Өглөг", text: "Бараа материалтай холбоотой өглөгөө гараар бүртгэж хянана." },
  { icon: Receipt, title: "Зарлага", text: "Эзэн болон худалдагч өдөр тутмын зарлагаа бүртгэнэ." },
  { icon: ArrowLeftRight, title: "Бараа шилжүүлэг", text: "Эзэн, худалдагч хооронд агуулах, салбарын барааг шилжүүлнэ." },
  { icon: Truck, title: "Хүргэлт", text: "Хүргэлтийн ажилтан, хөлсөө оруулж, бүрэн эсвэл хэсэгчлэн тулгана." },
  { icon: BarChart3, title: "Тайлан", text: "Өртөг, цэвэр ашиг, алдагдал, буцаалт, онлайн ба дэлгүүрийн борлуулалтын явц." },
  { icon: FileDown, title: "Тайлан татах, илгээх", text: "Сонгосон хугацааны тайлангаа татаж авах эсвэл имэйлээр илгээнэ." },
  { icon: ClipboardCheck, title: "Өдрийн хаалт", text: "Өдрийн бүх үйлдлээ эзэн рүү илгээнэ. Эзэн баталж, зөрүүтэй бол шалтгаантай цуцална." },
  { icon: Settings2, title: "Миний дэлгүүр", text: "Салбарын эрх сунгах, төлбөрийн түүх харах, худалдагч хуваарилах, нэр зураг солих." },
  { icon: Building2, title: "Олон салбар", text: "Нэг дэлгүүрт хэдэн ч салбар бүртгэнэ." },
  { icon: UserCog, title: "Худалдагчийн эрх", text: "Салбар бүрт 5 хүртэл худалдагч, эрхийг нь эзэн өөрөө хязгаарлана." },
  { icon: Activity, title: "Бодит цагийн хяналт", text: "Бүх салбарын борлуулалт дэлгүүрийн эзэнд realtime харагдана." },
  { icon: Bell, title: "Ухаалаг мэдэгдэл", text: "Үлдэгдэл тохируулсан тооноос доошлох, авлага, өглөгийн хугацаа дөхөхөд сануулна." },
  { icon: CalendarSearch, title: "Хугацаагаар хайх", text: "Аль ч цэсэнд эхлэх, дуусах огноо сонгож мэдээллээ шүүнэ." },
];

/** Contents page: every function the notebook has, one ruled line each. */
export function Features() {
  return (
    <section id="features" className="relative py-20 sm:py-28">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Боломжууд"
          tone="ink"
          tabTop="9rem"
          title="Бизнест хэрэгтэй бүх үйлдэл нэг дор"
          description="Борлуулалт, бараа, авлага, өглөг, хүргэлт, хаалт, тайлан — Цахим дэвтэр бүгдийг нэг дор шингээв."
        />

        <RevealGroup
          stagger={0.03}
          className="sheet-plain grid grid-cols-1 gap-x-14 rounded-sm border-2 border-text/85 px-6 py-4 sm:px-10 md:grid-cols-2"
        >
          {features.map((f) => (
            <RevealItem key={f.title}>
              <div className="group flex items-start gap-4 border-b border-dashed border-text/25 py-5">
                <f.icon
                  className="mt-0.5 h-6 w-6 shrink-0 text-cloth transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                  strokeWidth={1.75}
                />
                <div>
                  <h3 className="text-[15px] font-bold text-text">{f.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-text-secondary">{f.text}</p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
