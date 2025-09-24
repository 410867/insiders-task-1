import "./receipt.css";

const currency = (n) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

export default function ReceiptPage() {
  const invoiceNo = "3423140-1078";
  const date = new Date("2025-09-23");
  const vendor = {
    name: "DNSimple Corporation",
    address: "2412 Irwin Street, Melbourne, FL 32901, USA",
    email: "support@dnsimple.com",
  };
  const customer = { name: "NO B.V.", email: "nikolai@nikolaiOnken.com" };
  const items = [{ name: "Auto Renew connectr.co", note: "Domain renewal", qty: 1, price: 42.5 }];

  const subtotal = items.reduce((s, i) => s + i.price * (i.qty ?? 1), 0);
  const total = subtotal;

  return (
    <main className="wrap">
        <section className="card">
        <header className="head">
            <div>
            <h1 className="brand">mintline.ai</h1>
            <p className="muted-text">Receipt successfully processed</p>
            </div>
            <div className="tag">#{invoiceNo}</div>
        </header>
        <hr />

        <div className="content">
            <div className="grid two">
                <div>
                    <div className="label">DATE</div>
                    <div className="value">
                    {date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                    </div>
                </div>
                <div className="align-right">
                    <div className="label">AMOUNT PAID</div>
                    <div className="value strong">{currency(total)} USD</div>
                </div>
            </div>

            <div className="block-customer_vendor">
                <div>
                    <div className="label">VENDOR</div>
                    <div className="value">
                        <div>{vendor.name}</div>
                        <div className="muted">{vendor.address}</div>
                        <div className="muted">{vendor.email}</div>
                    </div>
                </div>
                <div>
                    <div className="label">CUSTOMER</div>
                    <div className="value">
                        <div>{customer.name}</div>
                        <div className="muted">{customer.email}</div>
                    </div>
                </div>
            </div>

            <div className="block-items_totals">
                <div className="section">
                    <div className="label">ITEMS</div>
                    <div className="table">
                        {items.map((it, i) => (
                        <div className="row" key={i}>
                            <div className="col grow">
                                <div>{it.name}</div>
                                <div className="muted small">
                                    {it.note}
                                    {it.qty ? ` · Quantity: ${it.qty}` : null}
                                </div>
                            </div>
                            <div className="col price">{currency(it.price)}</div>
                        </div>
                        ))}
                    </div>
                </div>

                <div className="totals">
                    <div className="line block-subtotal">
                        <span>Subtotal</span>
                        <span>{currency(subtotal)}</span>
                    </div>
                    <div className="line strong">
                        <span>Total</span>
                        <span>{currency(total)} USD</span>
                    </div>
                </div>
            </div>
        </div>

        <footer className="foot">
            <span>
            Processed and stored by <b>mintline.ai</b>
            </span>
        </footer>
        </section>
        <p className="note">
            This is an automated receipt confirmation. For any questions or discrepancies, please contact support.
        </p>
    </main>
  );
}
