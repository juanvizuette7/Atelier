"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { formatCOP, products, type Product } from "@/lib/products";
import { CheeseRain } from "@/components/cheese-rain";

type Screen = "welcome" | "avatar" | "shop";
type Avatar = "femenino" | "masculino";
type CartLine = { product: Product; quantity: number };
type SceneKind = "welcome" | "avatar" | "shop";

const WHATSAPP_NUMBER = "573215302158";
const WHATSAPP_GREETING = "\u00a1Hola, ATELIER! Quisiera m\u00e1s informaci\u00f3n sobre sus tablas de quesos y charcuter\u00eda. \u{1F9C0}";

function WhatsAppMark() {
  return (
    <svg className="whatsapp-mark" viewBox="0 0 32 32" aria-hidden="true">
      <path fill="#25D366" d="M16 2.7A13.2 13.2 0 0 0 4.65 22.65L2.7 29.3l6.8-1.78A13.2 13.2 0 1 0 16 2.7Z" />
      <path fill="#fff" d="M23.7 19.25c-.34-.17-2.02-.99-2.33-1.1-.31-.12-.54-.17-.77.17-.23.34-.88 1.1-1.08 1.33-.2.23-.4.26-.74.09-.34-.17-1.44-.53-2.74-1.69-1.02-.91-1.7-2.03-1.9-2.37-.2-.34-.02-.52.15-.69.15-.15.34-.4.51-.6.17-.2.23-.34.34-.57.11-.23.06-.43-.03-.6-.08-.17-.77-1.86-1.05-2.54-.28-.66-.56-.57-.77-.58l-.65-.01c-.23 0-.6.09-.91.43-.31.34-1.19 1.16-1.19 2.83 0 1.67 1.22 3.28 1.39 3.51.17.23 2.4 3.66 5.81 5.13.81.35 1.44.56 1.93.72.81.26 1.55.22 2.13.13.65-.1 2.02-.83 2.3-1.63.29-.8.29-1.49.2-1.63-.09-.14-.31-.23-.65-.4Z" />
    </svg>
  );
}

function Brand() {
  return (
    <a className="brand" href="#inicio" aria-label="Atelier del Sabor, inicio">
      <Image className="brand-logo" src="/images/atelier/Atelier_logo.png" alt="" width={2048} height={768} priority />
    </a>
  );
}

function Scene({ kind }: { kind: SceneKind }) {
  const source =
    kind === "welcome"
      ? "/images/atelier/scenes/atelier-welcome.svg"
      : kind === "shop"
        ? "/images/atelier/scenes/atelier-shop.svg"
        : "/images/atelier/scenes/atelier-avatars.svg";

  return (
    <div className={`scene scene-${kind}`} aria-hidden="true">
      {kind === "shop" && <Image className="scene-art scene-art-mobile" src="/images/atelier/scenes/atelier-shop-mobile.svg" alt="" fill priority sizes="100vw" />}
      <Image className="scene-art" src={source} alt="" fill priority sizes="100vw" />
    </div>
  );
}

function WelcomeScreen({ onBuy }: { onBuy: () => void }) {
  return (
    <motion.main
      id="inicio"
      className="welcome screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <header className="top-nav">
        <Brand />
        <nav aria-label="Navegación principal">
          <a href="#inicio">Inicio</a>
          <button onClick={onBuy}>Comprar</button>
        </nav>
      </header>

      <div className="welcome-body">
        <CheeseRain density="hero" />
        <section className="welcome-copy">
          <p className="eyebrow">TABLAS DE QUESOS · CHARCUTERÍA</p>
          <h1>
            <span className="welcome-title-line">¡La Navidad</span>
            <span className="title-ribbon">se comparte!</span>
          </h1>
          <p className="welcome-text">
            Una selección artesanal para reunirse, celebrar y compartir algo delicioso.
          </p>
          <button className="primary-action" onClick={onBuy}>
            ¡Comprar ahora! <ArrowRight size={20} strokeWidth={2.2} />
          </button>
          <p className="welcome-note">El arte de compartir empieza aquí.</p>
        </section>

        <section className="welcome-visual" aria-label="Tabla gourmet de quesos y charcuteria">
          <Scene kind="welcome" />
          <Image
            className="welcome-board"
            src="/images/atelier/scenes/cheese-board.svg"
            alt="Ilustracion de tabla gourmet con quesos, embutidos, uvas, fresas y aceitunas"
            width={1100}
            height={820}
            priority
          />
          <svg className="welcome-star" viewBox="0 0 100 100" aria-hidden="true">
            <path d="M50 4 62 34 95 37 70 59 77 92 50 75 23 92 30 59 5 37 38 34Z" fill="#FFF5CC" stroke="#FFF9E9" strokeWidth="4" strokeLinejoin="round" />
            <path d="M50 12 60 38 87 40 67 58 73 84 50 70 28 84 33 58 13 40 40 38Z" fill="#FFD451" stroke="#E8A91F" strokeWidth="3" strokeLinejoin="round" />
            <path d="m50 22 7 17 18 3-13 12 4 18-16-9-16 9 3-18-13-12 18-3Z" fill="#FFEFA3" />
          </svg>
        </section>
      </div>

      <footer className="welcome-footer">
        <span className="footer-brand">ATELIER DEL SABOR</span>
        <span className="footer-categories">Tablas &#183; Cajas gourmet &#183; Momentos especiales</span>
        <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">
          <WhatsAppMark /> Pedidos: 321 530 2158
        </a>
      </footer>

    </motion.main>
  );
}

function AvatarScreen({
  onChoose,
  onBack,
}: {
  onChoose: (avatar: Avatar) => void;
  onBack: () => void;
}) {
  const [selected, setSelected] = useState<Avatar | null>(null);
  const chooseTimer = useRef<number | null>(null);
  useEffect(() => () => {
    if (chooseTimer.current !== null) window.clearTimeout(chooseTimer.current);
  }, []);

  return (
    <motion.main
      className="avatar-screen screen"
      initial={{ opacity: 0, x: 22 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -22 }}
      transition={{ duration: 0.32 }}
    >
      <Scene kind="avatar" />
      <header className="top-nav avatar-nav">
        <button className="back-action" onClick={onBack}>
          <ArrowLeft size={19} /> Volver
        </button>
        <Brand />
        <span className="avatar-nav-spacer" aria-hidden="true" />
      </header>
      <CheeseRain density="soft" />

      <section className="avatar-content">
        <p className="eyebrow">TU EXPERIENCIA ATELIER</p>
        <h1>Elige tu personaje</h1>
        <p className="avatar-intro">
          {"\u00bfQui\u00e9n te acompa\u00f1ar\u00e1 a escoger tus tablas favoritas?"}
        </p>
        <div className="avatar-options">
          {(["masculino", "femenino"] as Avatar[]).map((avatar) => (
            <motion.button
              className={`avatar-option avatar-${avatar}${selected === avatar ? " is-selected" : ""}`}
              key={avatar}
              aria-pressed={selected === avatar}
              onClick={() => {
                if (chooseTimer.current !== null) window.clearTimeout(chooseTimer.current);
                setSelected(avatar);
                chooseTimer.current = window.setTimeout(() => onChoose(avatar), 760);
              }}
              whileHover={{ y: -5, scale: 1.012 }}
              whileTap={{ scale: 0.975 }}
              transition={{ type: "spring", stiffness: 280, damping: 24, mass: 0.7 }}
            >
              <span className={`gift-parcel gift-parcel-${avatar}`}>
                <span className="gift-lid" aria-hidden="true" />
                <span className="gift-bow" aria-hidden="true"><i /><i /></span>
                <span className="avatar-image-wrap">
                  <Image
                    src={`/images/atelier/personaje-${avatar}.png`}
                    alt={avatar === "masculino" ? "Personaje masculino de Atelier" : "Personaje femenino de Atelier"}
                    width={896}
                    height={1200}
                    priority
                  />
                </span>
                <span className="gift-label">
                  <span className="avatar-name">
                    {avatar === "masculino" ? "\u00c9l" : "Ella"}
                    <ArrowRight size={20} />
                  </span>
                </span>
                <span className="gift-detail gift-detail-one" aria-hidden="true" />
                <span className="gift-detail gift-detail-two" aria-hidden="true" />
                {selected === avatar && <span className="gift-selected">SELECCIONADO <Check size={17} strokeWidth={3} /></span>}
              </span>
            </motion.button>
          ))}
        </div>
      </section>
      <footer className="welcome-footer avatar-footer">
        <span className="footer-brand">ATELIER DEL SABOR</span>
        <span className="footer-categories">Tablas &#183; Cajas gourmet &#183; Momentos especiales</span>
        <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">
          <WhatsAppMark /> Pedidos: 321 530 2158
        </a>
      </footer>
    </motion.main>
  );
}

function ProductCard({
  product,
  quantity,
  onAdd,
  onRemove,
}: {
  product: Product;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
}) {
  return (
    <motion.article className="product" whileHover={{ y: -5, scale: 1.008 }} transition={{ type: "spring", stiffness: 300, damping: 24 }}>
      <div className="product-image">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 600px) 86vw, (max-width: 1100px) 42vw, 25vw"
        />
      </div>
      <div className="product-info">
        <div className="product-name-block">
          <h2>{product.name}</h2>
          <p className={`product-serves ${product.serves ? "" : "product-serves-placeholder"}`}>
            {product.serves ?? "\u00a0"}
          </p>
          <p className="product-description">{product.description}</p>
        </div>
        <strong className="product-price">{formatCOP(product.price)}</strong>
      </div>
      <div className="product-actions">
        {quantity > 0 && (
          <div className="quantity" aria-label={`Cantidad: ${quantity}`}>
            <button onClick={onRemove} aria-label={`Quitar una unidad de ${product.name}`}>
              <Minus size={16} />
            </button>
            <span>{quantity}</span>
            <button onClick={onAdd} aria-label={`Añadir una unidad de ${product.name}`}>
              <Plus size={16} />
            </button>
          </div>
        )}
        {quantity === 0 && <div className="quantity quantity-placeholder" aria-hidden="true"><span>0</span></div>}
        <button className={quantity ? "add-action is-added" : "add-action"} onClick={onAdd}>
          {quantity ? <><Check size={17} /> Añadir otra</> : <><Plus size={17} /> Añadir</>}
        </button>
      </div>
    </motion.article>
  );
}

function CartDrawer({
  cart,
  total,
  onClose,
  onChange,
}: {
  cart: CartLine[];
  total: number;
  onClose: () => void;
  onChange: (id: string, amount: number) => void;
}) {
  const count = cart.reduce((sum, line) => sum + line.quantity, 0);
  const whatsappPrice = (value: number) => formatCOP(value).replace(/\u00a0/g, " ");
  const orderItems = cart.map(({ product, quantity }) => {
    const details = [
      `\u{1F9C0} ${product.name}`,
      ...(product.serves ? [`\u{1F9C0} Presentaci\u00f3n: ${product.serves.replace(/^Para\s+/i, "")}`] : []),
      `\u{1F9C0} Cantidad: ${quantity} ${quantity === 1 ? "unidad" : "unidades"}`,
      `\u{1F9C0} ${quantity === 1 ? "Precio" : "Precio unitario"}: ${whatsappPrice(product.price)}`,
      ...(quantity > 1 ? [`\u{1F9C0} Subtotal: ${whatsappPrice(product.price * quantity)}`] : []),
    ];
    return details.join("\n\n");
  }).join("\n\n");
  const message = encodeURIComponent(
    `\u00a1Hola, Atelier del Sabor!\n\nQuisiera realizar el siguiente pedido:\n\n${orderItems}\n\nMuchas gracias!`,
  );

  return (
    <motion.div
      className="cart-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <motion.aside
        className="cart-drawer"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        aria-label="Mi pedido"
      >
        <div className="cart-header">
          <div>
            <p className="eyebrow">ATELIER DEL SABOR</p>
            <h2>Mi pedido <span>({count})</span></h2>
          </div>
          <button className="close-action" onClick={onClose} aria-label="Cerrar pedido"><X /></button>
        </div>

        {cart.length ? (
          <div className="cart-items">
            {cart.map((line) => (
              <div className="cart-item" key={line.product.id}>
                <div className="cart-item-image">
                  <Image src={line.product.image} alt="" fill sizes="84px" />
                </div>
                <div className="cart-item-content">
                  <div className="cart-item-heading">
                    <div>
                      <h3>{line.product.name}</h3>
                      {line.product.serves && <p className="cart-item-serves">{line.product.serves}</p>}
                    </div>
                    <strong>{formatCOP(line.product.price * line.quantity)}</strong>
                  </div>
                  <p className="cart-item-unit">{formatCOP(line.product.price)} por unidad</p>
                  <div className="cart-quantity">
                    <button onClick={() => onChange(line.product.id, -1)} aria-label={`Disminuir ${line.product.name}`}><Minus size={15} /></button>
                    <span>{line.quantity}</span>
                    <button onClick={() => onChange(line.product.id, 1)} aria-label={`Aumentar ${line.product.name}`}><Plus size={15} /></button>
                    <button className="remove-action" onClick={() => onChange(line.product.id, -line.quantity)} aria-label={`Eliminar ${line.product.name}`}><Trash2 size={15} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="cart-empty">
            <ShoppingBag size={32} />
            <p>Tu pedido está esperando una buena tabla.</p>
          </div>
        )}

        <div className="cart-footer">
          <div className="cart-total"><span>Total</span><strong>{formatCOP(total)}</strong></div>
          <a
            className={`whatsapp-action ${cart.length ? "" : "is-disabled"}`}
            href={cart.length ? `https://wa.me/${WHATSAPP_NUMBER}?text=${message}` : undefined}
            target="_blank"
            rel="noreferrer"
            aria-disabled={!cart.length}
          >
            <WhatsAppMark /> Finalizar por WhatsApp <ArrowRight size={18} />
          </a>
          <button className="online-action" disabled>
            Pagar en línea <span>Próximamente</span>
          </button>
          <p>El pedido se confirma directamente con Atelier.</p>
        </div>
      </motion.aside>
    </motion.div>
  );
}

function ShopScreen({
  avatar,
  cart,
  onAdd,
  onChange,
  onOpenCart,
  onChangeAvatar,
}: {
  avatar: Avatar;
  cart: CartLine[];
  onAdd: (product: Product) => void;
  onChange: (id: string, amount: number) => void;
  onOpenCart: () => void;
  onChangeAvatar: () => void;
}) {
  const count = cart.reduce((sum, line) => sum + line.quantity, 0);
  const total = cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0);

  return (
    <motion.main
      className="shop-screen screen"
      initial={{ opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -18 }}
      transition={{ duration: 0.32 }}
    >
      <section className="shop-stage">
        <Scene kind="shop" />
        <CheeseRain density="soft" />
        <button className="stage-back" onClick={onChangeAvatar} aria-label="Cambiar personaje" title="Cambiar personaje"><ArrowLeft size={18} /></button>
        <Image
          className="stage-character"
          src={`/images/atelier/personaje-${avatar}.png`}
          alt="Personaje elegido para acompañar tu pedido"
          width={896}
          height={1200}
          priority
        />
        <Image
          className="stage-pug"
          src="/images/atelier/mascota-pug.png"
          alt="Pug de Atelier"
          width={896}
          height={1200}
        />
      </section>

      <section className="shop-content">
        <header className="shop-nav">
          <Brand />
          <span className="shop-nav-label">SELECCIÓN GOURMET</span>
          <button className="mobile-cart" onClick={onOpenCart} aria-label={`Ver pedido, ${count} productos`}>
            <ShoppingBag size={19} /> {count}
          </button>
        </header>

        <div className="shop-body">
          <header className="shop-heading">
            <div>
              <p className="eyebrow">TABLAS Y CAJAS GOURMET</p>
              <h1>Arma tu pedido</h1>
              <p>Elige tus favoritas y prepara algo especial para compartir.</p>
            </div>
          </header>

          <div className="product-grid">
            {products.map((product) => {
              const quantity = cart.find((line) => line.product.id === product.id)?.quantity ?? 0;
              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  quantity={quantity}
                  onAdd={() => onAdd(product)}
                  onRemove={() => onChange(product.id, -1)}
                />
              );
            })}
          </div>
        </div>

        <div className="order-bar">
          <div className="order-total">
            <span className="bag-count"><ShoppingBag size={22} />{count > 0 && <i>{count}</i>}</span>
            <div><span>Tu pedido</span><strong>{formatCOP(total)}</strong></div>
          </div>
          <button onClick={onOpenCart}>Ver mi pedido <ArrowRight size={19} /></button>
        </div>
      </section>
    </motion.main>
  );
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [avatar, setAvatar] = useState<Avatar>("femenino");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const total = useMemo(
    () => cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0),
    [cart],
  );

  function add(product: Product) {
    setCart((current) =>
      current.some((line) => line.product.id === product.id)
        ? current.map((line) => line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line)
        : [...current, { product, quantity: 1 }],
    );
  }

  function change(id: string, amount: number) {
    setCart((current) => current
      .map((line) => line.product.id === id ? { ...line, quantity: line.quantity + amount } : line)
      .filter((line) => line.quantity > 0));
  }

  return (
    <>
      <AnimatePresence mode="wait">
        {screen === "welcome" ? (
          <WelcomeScreen key="welcome" onBuy={() => setScreen("avatar")} />
        ) : screen === "avatar" ? (
          <AvatarScreen
            key="avatar"
            onBack={() => setScreen("welcome")}
            onChoose={(person) => { setAvatar(person); setScreen("shop"); }}
          />
        ) : (
          <ShopScreen
            key="shop"
            avatar={avatar}
            cart={cart}
            onAdd={add}
            onChange={change}
            onOpenCart={() => setCartOpen(true)}
            onChangeAvatar={() => setScreen("avatar")}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {cartOpen && (
          <CartDrawer cart={cart} total={total} onClose={() => setCartOpen(false)} onChange={change} />
        )}
      </AnimatePresence>
      {screen === "welcome" && !cartOpen && (
        <a
          className="whatsapp-float"
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_GREETING)}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Escribir por WhatsApp a Atelier del Sabor"
          title="Escríbenos por WhatsApp"
        >
          <WhatsAppMark />
        </a>
      )}
    </>
  );
}
