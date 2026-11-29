import { type FormEvent, useState } from 'react';
import {
  AlertOctagon,
  Database,
  KeyRound,
  Lock,
  PlusCircle,
  Search,
  ShieldCheck,
  Unlock,
} from 'lucide-react';
import {
  caesarCipher,
  INITIAL_SIMULATED_DB,
  SLIDE_05,
  SLIDE_06,
  SLIDE_07,
  SLIDE_08,
  SLIDE_09,
  SLIDE_10,
  SLIDE_11,
  SLIDE_12,
  type SimulatedCustomerRow,
} from '../data/presentationData';
import customerDbImg from '../assets/customer-db-encrypted.jpg';
import SqlCodeViewer from './SqlCodeViewer';

function parseSafeInt(value: string): number | null {
  if (value.trim() === '') return null;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) ? parsed : null;
}

/**
 * Slides 05–12: Plaintext vs Encrypted fields, Caesar math & live tester,
 * interactive simulated SQL INSERT + encrypted DB screenshot + HTML decryption + Risk conclusion.
 */
export default function BottomSlides() {
  // Slide 08: Live Caesar tester state
  const [demoText, setDemoText] = useState(SLIDE_08.defaultText);
  const [demoKey, setDemoKey] = useState(String(SLIDE_08.defaultKey));
  const [demoOut, setDemoOut] = useState('KHOOR');
  const [demoStatus, setDemoStatus] = useState('');

  // Shared Simulated Database (Slides 09, 10, 11)
  const [dbRows, setDbRows] = useState<SimulatedCustomerRow[]>(INITIAL_SIMULATED_DB);

  // Slide 09: Customer Insert Form state
  const [cidInput, setCidInput] = useState('103');
  const [nameInput, setNameInput] = useState('MOHAMED');
  const [phoneInput, setPhoneInput] = useState('01000000003');
  const [addressInput, setAddressInput] = useState('GIZA');
  const [insertStatus, setInsertStatus] = useState('');
  const [sqlPreview, setSqlPreview] = useState(SLIDE_09.sqlPlaceholder);

  // Slide 11: Decryption Lookup state
  const [findIdInput, setFindIdInput] = useState('101');
  const [decKeyInput, setDecKeyInput] = useState('3');
  const [restoredResult, setRestoredResult] = useState<{
    error?: string;
    fields?: { label: string; value: string }[];
  }>({});

  const runCaesarDemo = (direction: 1 | -1) => {
    const parsedKey = parseSafeInt(demoKey);
    if (parsedKey === null) {
      setDemoStatus('أدخل مفتاحًا صحيحًا.');
      return;
    }
    setDemoStatus('');
    setDemoOut(caesarCipher(demoText, parsedKey * direction));
  };

  const handleCustomerSubmit = (event: FormEvent) => {
    event.preventDefault();
    const id = Number(cidInput);
    if (
      !Number.isSafeInteger(id) ||
      id < 1 ||
      id > 2147483647 ||
      dbRows.some((r) => r.id === id)
    ) {
      setInsertStatus('رقم العميل غير صالح أو موجود مسبقًا.');
      return;
    }

    const encName = caesarCipher(nameInput.trim().toUpperCase(), 3);
    const encAddress = caesarCipher(addressInput.trim().toUpperCase(), 3);
    const cleanPhone = phoneInput.trim();

    if (
      !encName ||
      !encAddress ||
      encName.length > 100 ||
      encAddress.length > 200 ||
      cleanPhone.length > 20
    ) {
      setInsertStatus('تحقق من أطوال الحقول.');
      return;
    }

    const newRow: SimulatedCustomerRow = {
      id,
      name: encName,
      phone: cleanPhone,
      address: encAddress,
    };

    setDbRows((prev) => [...prev, newRow]);
    setInsertStatus('تم الحفظ في الجدول التجريبي. انتقل للسلايد التالي.');
    setSqlPreview(
      `INSERT INTO Customer (Customer_ID, Name, Phone, Address)\nVALUES (${newRow.id}, '${newRow.name}', '${newRow.phone}', '${newRow.address}');`
    );
    setFindIdInput(String(id));
    setCidInput(String(id + 1));
  };

  const handleRestore = () => {
    const targetId = Number(findIdInput);
    const parsedKey = parseSafeInt(decKeyInput);
    const found = dbRows.find((r) => r.id === targetId);

    if (!found || parsedKey === null) {
      setRestoredResult({ error: 'رقم العميل غير موجود أو المفتاح غير صالح.' });
      return;
    }

    setRestoredResult({
      fields: [
        { label: 'Name', value: caesarCipher(found.name, -parsedKey) },
        { label: 'Phone', value: found.phone },
        { label: 'Address', value: caesarCipher(found.address, -parsedKey) },
      ],
    });
  };

  return (
    <div className="space-y-16">
      {/* ==================== SLIDE 05 ==================== */}
      <section
        id="slide-05"
        data-scene="3d-card"
        dir="rtl"
        className="glass-panel rounded-3xl p-6 sm:p-10"
      >
        <span className="inline-flex rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
          {SLIDE_05.tag}
        </span>
        <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
          {SLIDE_05.title}
        </h2>

        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/75 p-5">
          <h3 dir="ltr" className="mb-3 font-mono text-base font-bold text-cyan-300">
            {SLIDE_05.tableHeading}
          </h3>
          <div className="overflow-x-auto">
            <table dir="ltr" className="w-full text-left font-mono text-sm">
              <thead className="border-b border-slate-800 bg-slate-950 text-cyan-300">
                <tr>
                  <th className="px-4 py-2.5">Customer_ID (PK)</th>
                  <th className="px-4 py-2.5">Name</th>
                  <th className="px-4 py-2.5">Phone</th>
                  <th className="px-4 py-2.5">Address</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {SLIDE_05.rows.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-800/40">
                    <td className="px-4 py-2.5 text-slate-300">{row.id}</td>
                    <td className="px-4 py-2.5 font-bold text-amber-300">{row.name}</td>
                    <td className="px-4 py-2.5 text-slate-300">{row.phone}</td>
                    <td className="px-4 py-2.5 font-bold text-amber-300">{row.address}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-5 rounded-xl border-r-4 border-amber-400 bg-amber-950/25 px-4 py-3 text-sm text-amber-200">
          {SLIDE_05.note}
        </p>
      </section>

      {/* ==================== SLIDE 06 ==================== */}
      <section
        id="slide-06"
        data-scene="3d-card"
        dir="rtl"
        className="glass-panel rounded-3xl p-6 sm:p-10"
      >
        <span className="inline-flex rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
          {SLIDE_06.tag}
        </span>
        <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
          {SLIDE_06.title}
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-5">
            <div className="flex items-center gap-2 text-emerald-300">
              <Lock className="h-4 w-4" />
              <h3 className="font-bold">{SLIDE_06.encryptedHeading}</h3>
            </div>
            <div dir="ltr" className="mt-3 flex flex-wrap gap-2 font-mono text-sm">
              {SLIDE_06.encryptedFields.map((field) => (
                <span
                  key={field}
                  className="rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-emerald-200"
                >
                  {field}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-amber-500/30 bg-amber-950/15 p-5">
            <div className="flex items-center gap-2 text-amber-300">
              <Unlock className="h-4 w-4" />
              <h3 className="font-bold">{SLIDE_06.unchangedHeading}</h3>
            </div>
            <div dir="ltr" className="mt-3 flex flex-wrap gap-2 font-mono text-sm">
              {SLIDE_06.unchangedFields.map((field) => (
                <span
                  key={field}
                  className="rounded-lg border border-amber-500/35 bg-amber-500/10 px-3 py-1 text-amber-200"
                >
                  {field}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6">
          <SqlCodeViewer
            block={{ title: 'Customer Table Definition (SQL)', code: SLIDE_06.sqlCode }}
          />
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
          {SLIDE_06.explanation}
        </p>
      </section>

      {/* ==================== SLIDE 07 ==================== */}
      <section
        id="slide-07"
        data-scene="3d-card"
        dir="rtl"
        className="glass-panel rounded-3xl p-6 sm:p-10"
      >
        <span className="inline-flex rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
          {SLIDE_07.tag}
        </span>
        <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
          {SLIDE_07.title}
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div
            dir="ltr"
            className="rounded-2xl border border-cyan-500/30 bg-slate-900/75 p-5 text-center font-mono text-2xl font-bold text-cyan-300"
          >
            {SLIDE_07.encryptFormula}
          </div>
          <div
            dir="ltr"
            className="rounded-2xl border border-emerald-500/30 bg-slate-900/75 p-5 text-center font-mono text-2xl font-bold text-emerald-300"
          >
            {SLIDE_07.decryptFormula}
          </div>
        </div>

        <p className="mt-4 text-base text-slate-200">{SLIDE_07.description}</p>

        <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950/75 p-4">
          <table dir="ltr" className="w-full text-center font-mono text-xs sm:text-sm">
            <tbody>
              <tr className="border-b border-slate-800">
                <td className="px-3 py-2 text-left font-bold text-slate-300">Original</td>
                {SLIDE_07.originalAlphabet.map((ch) => (
                  <td key={ch} className="px-1.5 py-2 text-slate-200">
                    {ch}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-3 py-2 text-left font-bold text-emerald-300">Encrypted</td>
                {SLIDE_07.encryptedAlphabet.map((ch, idx) => (
                  <td key={idx} className="px-1.5 py-2 font-bold text-emerald-300">
                    {ch}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs text-slate-400">{SLIDE_07.source}</p>
      </section>

      {/* ==================== SLIDE 08 ==================== */}
      <section
        id="slide-08"
        data-scene="3d-card"
        dir="rtl"
        className="glass-panel rounded-3xl p-6 sm:p-10"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
          <KeyRound className="h-3.5 w-3.5" />
          {SLIDE_08.tag}
        </span>
        <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
          {SLIDE_08.title}
        </h2>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <label className="block text-sm font-bold text-slate-200">
              النص (English)
              <input
                dir="ltr"
                value={demoText}
                onChange={(e) => setDemoText(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 font-mono text-white outline-none focus:border-cyan-400"
              />
            </label>

            <label className="mt-4 block text-sm font-bold text-slate-200">
              المفتاح الرقمي
              <input
                dir="ltr"
                type="number"
                step={1}
                value={demoKey}
                onChange={(e) => setDemoKey(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 font-mono text-white outline-none focus:border-cyan-400"
              />
            </label>

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => runCaesarDemo(1)}
                className="cursor-pointer rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-400"
              >
                تشفير
              </button>
              <button
                type="button"
                onClick={() => runCaesarDemo(-1)}
                className="cursor-pointer rounded-xl border border-slate-700 bg-slate-800 px-5 py-2.5 text-sm font-bold text-white transition hover:border-cyan-400"
              >
                فك التشفير
              </button>
            </div>

            {demoStatus && (
              <p className="mt-3 text-sm font-semibold text-amber-300">{demoStatus}</p>
            )}
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-5">
            <div>
              <h3 className="text-sm font-bold text-cyan-300">الناتج</h3>
              <div
                dir="ltr"
                className="mt-3 break-all font-mono text-3xl font-extrabold text-emerald-300 sm:text-4xl"
              >
                {demoOut}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setDemoText(demoOut)}
              className="mt-5 w-fit cursor-pointer rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-bold text-slate-200 transition hover:border-cyan-400"
            >
              استخدام الناتج كمدخل
            </button>
          </div>
        </div>

        <pre
          dir="ltr"
          className="mt-5 rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-sm text-cyan-200"
        >
          {SLIDE_08.exampleChain}
        </pre>
      </section>

      {/* ==================== SLIDE 09 ==================== */}
      <section
        id="slide-09"
        data-scene="3d-card"
        dir="rtl"
        className="glass-panel rounded-3xl p-6 sm:p-10"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
          <PlusCircle className="h-3.5 w-3.5" />
          {SLIDE_09.tag}
        </span>
        <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
          {SLIDE_09.title}
        </h2>

        <form onSubmit={handleCustomerSubmit} className="mt-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="block text-sm font-bold text-slate-200">
              Customer ID
              <input
                dir="ltr"
                type="number"
                min={1}
                required
                value={cidInput}
                onChange={(e) => setCidInput(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 font-mono text-white outline-none focus:border-cyan-400"
              />
            </label>

            <label className="block text-sm font-bold text-slate-200">
              Name (English)
              <input
                dir="ltr"
                required
                pattern="[A-Za-z ]+"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 font-mono text-white outline-none focus:border-cyan-400"
              />
            </label>

            <label className="block text-sm font-bold text-slate-200">
              Phone
              <input
                dir="ltr"
                required
                pattern="[0-9+ -]+"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 font-mono text-white outline-none focus:border-cyan-400"
              />
            </label>

            <label className="block text-sm font-bold text-slate-200">
              Address (English)
              <input
                dir="ltr"
                required
                pattern="[A-Za-z ]+"
                value={addressInput}
                onChange={(e) => setAddressInput(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 font-mono text-white outline-none focus:border-cyan-400"
              />
            </label>
          </div>

          <button
            type="submit"
            className="mt-5 cursor-pointer rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg transition hover:scale-[1.01]"
          >
            تشفير وحفظ في الجدول التجريبي
          </button>
        </form>

        {insertStatus && (
          <p className="mt-4 text-sm font-bold text-emerald-300" aria-live="polite">
            {insertStatus}
          </p>
        )}

        <div className="mt-6">
          <SqlCodeViewer
            block={{ title: 'SQL INSERT — Preview', code: sqlPreview }}
          />
        </div>
      </section>

      {/* ==================== SLIDE 10 ==================== */}
      <section
        id="slide-10"
        data-scene="3d-card"
        dir="rtl"
        className="glass-panel rounded-3xl p-6 sm:p-10"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
          <Database className="h-3.5 w-3.5" />
          {SLIDE_10.tag}
        </span>
        <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
          {SLIDE_10.title}
        </h2>

        <div className="mt-6 overflow-hidden rounded-2xl border border-cyan-500/30 bg-slate-950/80 p-2 shadow-2xl">
          <img
            src={customerDbImg}
            alt={SLIDE_10.title}
            className="w-full rounded-xl object-contain"
          />
        </div>
      </section>

      {/* ==================== SLIDE 11 ==================== */}
      <section
        id="slide-11"
        data-scene="3d-card"
        dir="rtl"
        className="glass-panel rounded-3xl p-6 sm:p-10"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
          <Search className="h-3.5 w-3.5" />
          {SLIDE_11.tag}
        </span>
        <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
          {SLIDE_11.title}
        </h2>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <label className="block text-sm font-bold text-slate-200">
              رقم العميل
              <input
                dir="ltr"
                type="number"
                value={findIdInput}
                onChange={(e) => setFindIdInput(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 font-mono text-white outline-none focus:border-cyan-400"
              />
            </label>

            <label className="mt-4 block text-sm font-bold text-slate-200">
              مفتاح فك التشفير
              <input
                dir="ltr"
                type="number"
                step={1}
                value={decKeyInput}
                onChange={(e) => setDecKeyInput(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 font-mono text-white outline-none focus:border-cyan-400"
              />
            </label>

            <button
              type="button"
              onClick={handleRestore}
              className="mt-4 cursor-pointer rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
            >
              استرجاع البيانات
            </button>
          </div>

          <div className="rounded-2xl border border-cyan-500/25 bg-slate-900/70 p-5">
            <h3 className="text-sm font-bold text-cyan-300">البيانات المسترجعة</h3>
            <div className="mt-3 space-y-2" aria-live="polite">
              {restoredResult.error ? (
                <p className="text-sm font-bold text-rose-300">{restoredResult.error}</p>
              ) : restoredResult.fields ? (
                restoredResult.fields.map((item) => (
                  <p
                    key={item.label}
                    dir="ltr"
                    className="rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 font-mono text-sm text-emerald-300"
                  >
                    <strong className="text-slate-300">{item.label}: </strong>
                    {item.value}
                  </p>
                ))
              ) : (
                <p className="text-sm text-slate-300">
                  اختر العميل ثم اضغط استرجاع البيانات.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6">
          <SqlCodeViewer
            block={{ title: 'SQL SELECT Query', code: SLIDE_11.selectSql }}
          />
        </div>

        <p className="mt-4 rounded-xl border-r-4 border-amber-400 bg-amber-950/25 px-4 py-3 text-sm text-amber-200">
          {SLIDE_11.note}
        </p>
      </section>

      {/* ==================== SLIDE 12 ==================== */}
      <section
        id="slide-12"
        data-scene="3d-card"
        dir="rtl"
        className="glass-panel rounded-3xl p-6 sm:p-10"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5" />
          {SLIDE_12.tag}
        </span>
        <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
          {SLIDE_12.title}
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {SLIDE_12.cards.map((card) => (
            <div
              key={card.heading}
              className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5"
            >
              <div className="flex items-center gap-2 text-cyan-300">
                <AlertOctagon className="h-4 w-4 text-emerald-400" />
                <h3 className="text-base font-bold">{card.heading}</h3>
              </div>
              {card.body && (
                <p className="mt-2.5 text-sm leading-relaxed text-slate-200">{card.body}</p>
              )}
              {card.lines && (
                <ul className="mt-2.5 space-y-1 text-sm text-slate-200">
                  {card.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <p className="mt-5 rounded-xl border-r-4 border-amber-400 bg-amber-950/25 px-4 py-3 text-sm text-amber-200">
          {SLIDE_12.note}
        </p>

        <div className="mt-8 text-center">
          <p className="bg-gradient-to-r from-cyan-300 via-white to-emerald-300 bg-clip-text text-3xl font-extrabold text-transparent sm:text-4xl">
            {SLIDE_12.closingHero}
          </p>
        </div>
      </section>
    </div>
  );
}
