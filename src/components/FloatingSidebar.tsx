import type { ReactNode } from "react";
import izvajalciIcon from "../assets/izvajalci.svg";
import zavezanciIcon from "../assets/zavezanci.svg";
import zzzsIcon from "../assets/zzzslogo.svg";
import dolgotrajnaOskrbaIcon from "../assets/dolgotrajna-oskrba.svg";
import "./FloatingSidebar.css";

interface SubnavItem {
  href: string;
  title?: string;
  icon: string;
  label: ReactNode;
}

const items: SubnavItem[] = [
  {
    href: "https://partner.zzzs.si/",
    title:
      "Izvajalci zdravstvenih storitev in dobavitelji medicinskih pripomočkov",
    icon: izvajalciIcon,
    label: (
      <>
        Izvajalci zdravstvenih storitev in
        <br />
        dobavitelji medicinskih pripomočkov
      </>
    ),
  },
  {
    href: "https://zavezanec.zzzs.si/",
    title: "Zavezanci za prijavo in za prispevek",
    icon: zavezanciIcon,
    label: (
      <>
        Zavezanci za prijavo in
        <br />
        za prispevek
      </>
    ),
  },
  {
    href: "https://www.zzzs.si/",
    title: "Zavod za zdravstveno zavarovanje Slovenije",
    icon: zzzsIcon,
    label: "Zavod za zdravstveno zavarovanje Slovenije",
  },
  {
    href: "https://www.zzzs.si/dolgotrajna-oskrba/",
    icon: dolgotrajnaOskrbaIcon,
    label: "Dolgotrajna oskrba",
  },
];

function FloatingSidebar() {
  return (
    <div className="subnav-menu">
      <div className="subnav-content">
        {items.map((item, index) => (
          <div className={`subnav-item navitem-${index + 1}`} key={item.href}>
            <a href={item.href} title={item.title}>
              <img src={item.icon} alt={item.title ?? ""} />
              <span>{item.label}</span>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FloatingSidebar;
