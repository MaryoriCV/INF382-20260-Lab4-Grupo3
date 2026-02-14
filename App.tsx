
import React, { useState } from 'react';
import { Screen, Contact, TransactionResult, Account, Service } from './types';
import { MOCK_ACCOUNTS, MOCK_CONTACTS, Icons, MOCK_SERVICES } from './constants';

// --- Shared Components ---

const Header: React.FC<{ 
  title?: string; 
  onBack?: () => void; 
  onClose?: () => void;
}> = ({ title, onBack, onClose }) => (
  <header className="px-5 py-6 flex items-center justify-between bg-white sticky top-0 z-50">
    <div className="flex items-center gap-4">
      {onBack && (
        <button onClick={onBack} className="p-1 active:opacity-50">
          <Icons.Back />
        </button>
      )}
      {!onBack && <Icons.Logo />}
      <h1 className="text-xl font-bold text-gray-800 ml-1">{title || 'Banco Choclito'}</h1>
    </div>
    <div className="flex items-center gap-6">
      <button className="text-black font-bold text-2xl active:opacity-50">?</button>
      <button className="flex flex-col gap-1.5 active:opacity-50">
        <div className="w-7 h-0.5 bg-black"></div>
        <div className="w-7 h-0.5 bg-black"></div>
        <div className="w-7 h-0.5 bg-black"></div>
      </button>
    </div>
  </header>
);

const Button: React.FC<{ 
  label: string; 
  onClick: () => void; 
  variant?: 'primary' | 'secondary' | 'outline';
  disabled?: boolean;
}> = ({ label, onClick, variant = 'primary', disabled }) => {
  const variants = {
    primary: 'bg-sky-400 text-white shadow-sm',
    secondary: 'bg-sky-100 text-sky-700 border border-sky-200',
    outline: 'border border-gray-300 text-gray-700 bg-white',
  };

  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`w-full py-4 px-6 rounded-2xl font-bold transition-all active:scale-95 disabled:opacity-50 ${variants[variant]}`}
    >
      {label}
    </button>
  );
};

const Modal: React.FC<{ 
  isOpen: boolean; 
  title: string; 
  message: string; 
  onClose: () => void; 
}> = ({ isOpen, title, message, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
      <div className="bg-gray-100 rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl">
        <div className="p-8 text-center">
          <h3 className="text-xl font-bold mb-3">{title}</h3>
          <p className="text-gray-600 mb-8 leading-relaxed">{message}</p>
          <button 
            onClick={onClose}
            className="w-full bg-white border border-gray-200 py-4 rounded-xl font-bold text-sky-500 active:bg-gray-50"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Application ---

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('HOME');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showPasswordGate, setShowPasswordGate] = useState(false);
  const [pendingAction, setPendingAction] = useState<Screen | null>(null);
  const [password, setPassword] = useState('');
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState({ title: '', text: '' });
  
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [transactionResult, setTransactionResult] = useState<TransactionResult | null>(null);
  const [balancesVisible, setBalancesVisible] = useState(true);
  const [amount, setAmount] = useState('00.00');

  const handlePasswordSubmit = () => {
    if (password === '1234') { 
      setIsAuthenticated(true);
      setShowPasswordGate(false);
      setPassword('');
      
      if (pendingAction && pendingAction !== 'HOME') {
        setCurrentScreen(pendingAction);
      } else {
        setCurrentScreen('HOME');
      }
      setPendingAction(null);
    } else {
      setErrorMessage({
        title: 'Datos incorrectos',
        text: 'No te preocupes, intenta de nuevo. Pero recuerda que tienes 3 intentos antes de que se bloquee tu tarjeta'
      });
      setShowErrorModal(true);
    }
  };

  const navigateToSecure = (screen: Screen) => {
    if (!isAuthenticated) {
      setPendingAction(screen);
      setShowPasswordGate(true);
    } else {
      setCurrentScreen(screen);
    }
  };

  // --- Views ---

  const renderHome = () => (
    <div className="flex flex-col h-screen bg-white">
      <Header />
      <main className="flex-1 px-6 pb-6 space-y-12 overflow-y-auto">
        <section className="text-center space-y-2 pt-10">
          <h2 className="text-5xl font-light text-gray-900 tracking-tight">Hola Maryori</h2>
          <p className="text-gray-500 text-lg">¡Que bueno tenerte de regreso!</p>
        </section>

        {/* Home con solo 2 opciones principales */}
        <section className="flex justify-center gap-10">
          <div className="flex flex-col items-center gap-3">
            <button 
              onClick={() => navigateToSecure('PLINEAR_MENU')}
              className="w-24 h-24 bg-sky-200 rounded-[2.5rem] flex items-center justify-center shadow-sm active:scale-95 transition-transform"
            >
              <Icons.Send />
            </button>
            <span className="text-sm font-bold text-gray-800">Plinear</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <button 
              onClick={() => navigateToSecure('TRANSFER_DESTINATION')}
              className="w-24 h-24 bg-sky-200 rounded-[2.5rem] flex items-center justify-center shadow-sm active:scale-95 transition-transform"
            >
              <Icons.Transfer />
            </button>
            <span className="text-sm font-bold text-gray-800">Transferir dinero</span>
          </div>
        </section>

        {!isAuthenticated && (
          <section className="space-y-5 px-2 py-4 border-t border-gray-100">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-2xl">
                <span className="text-gray-500 font-medium tracking-widest">************84</span>
                <button className="text-sky-500 font-bold">Cambiar</button>
              </div>
              <input 
                type="password" 
                placeholder="Ingrese su contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-5 border border-gray-200 rounded-2xl outline-none focus:border-sky-400 placeholder:text-gray-400 text-center tracking-[0.2em]"
              />
            </div>
            <Button label="Ingresar" onClick={handlePasswordSubmit} />
            <div className="text-center">
              <button className="text-gray-400 text-sm font-medium">¿Olvidaste tu contraseña?</button>
            </div>
          </section>
        )}

        {isAuthenticated && (
          <section className="space-y-6 pt-2">
             <div className="pb-1">
                <h3 className="text-lg font-bold text-gray-800">Tus productos</h3>
                <div className="w-full h-[1px] bg-gray-100 mt-2"></div>
             </div>
             <div className="space-y-3">
               {MOCK_ACCOUNTS.map(acc => (
                 <div key={acc.id} className="bg-sky-300 rounded-3xl p-6 flex items-center justify-between shadow-sm active:opacity-80 transition-opacity">
                   <div className="flex items-center gap-4">
                     <div className="w-12 h-12 bg-white/30 rounded-2xl flex items-center justify-center border border-white/20">
                       <Icons.Bag />
                     </div>
                     <span className="font-bold text-gray-800 text-lg">{acc.type}</span>
                   </div>
                   <div className="flex items-center gap-3">
                     <span className="text-xl font-bold text-gray-900">S/ {balancesVisible ? acc.balance.toFixed(2) : '***'}</span>
                     <button onClick={() => setBalancesVisible(!balancesVisible)} className="p-1 active:opacity-50">
                        <Icons.Eye />
                     </button>
                   </div>
                 </div>
               ))}
             </div>
          </section>
        )}
      </main>
    </div>
  );

  const renderPlinearMenu = () => (
    <div className="flex flex-col h-screen bg-white animate-in fade-in duration-300">
      <Header onBack={() => setCurrentScreen('HOME')} title="Plinear" />
      <main className="flex-1 px-6 pt-8 space-y-10">
        <section className="text-center space-y-2">
          <h2 className="text-3xl font-bold text-gray-800">¿Qué deseas hacer?</h2>
          <p className="text-gray-500">Selecciona una opción de Plinear</p>
        </section>

        <section className="grid grid-cols-2 gap-6">
          {[
            { id: 'PLINEAR_CONTACTS', label: 'Plinear a celular', icon: <Icons.Send /> },
            { id: 'SCAN_QR', label: 'Pagar con QR', icon: <Icons.QR /> },
            { id: 'PAY_SERVICES', label: 'Pagar servicios', icon: <Icons.Water /> },
            { id: 'BLOCK_CARD', label: 'Bloquear tarjeta', icon: <Icons.Lock /> },
          ].map((action) => (
            <button 
              key={action.id} 
              onClick={() => setCurrentScreen(action.id as Screen)}
              className="flex flex-col items-center gap-4 p-6 bg-sky-50 rounded-[2.5rem] border border-sky-100 transition-all active:scale-95 shadow-sm"
            >
              <div className="w-16 h-16 bg-sky-200 rounded-2xl flex items-center justify-center text-gray-800">
                {action.icon}
              </div>
              <span className="text-xs text-center font-bold text-gray-800 uppercase tracking-wide">{action.label}</span>
            </button>
          ))}
        </section>
      </main>
    </div>
  );

  const renderPasswordGate = () => (
    <div className="flex flex-col h-screen bg-white animate-in slide-in-from-right duration-300">
      <Header onBack={() => { setShowPasswordGate(false); setPendingAction(null); }} />
      <main className="flex-1 p-8 flex flex-col items-center justify-center space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-light text-gray-800 capitalize">
            Confirmación
          </h2>
          <p className="text-gray-500">Ingresa tu contraseña de 4 dígitos para continuar</p>
        </div>
        
        <div className="w-full space-y-8">
          <input 
            type="password" 
            autoFocus
            placeholder="****"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-5 border border-gray-200 rounded-2xl outline-none focus:border-sky-400 text-center text-4xl tracking-[1em] placeholder:text-base placeholder:tracking-normal"
          />
          <Button label="Validar identidad" onClick={handlePasswordSubmit} />
        </div>

        <button className="text-gray-400 font-medium">¿Olvidaste tu contraseña?</button>
      </main>
    </div>
  );

  const renderPlinearContacts = () => (
    <div className="flex flex-col h-screen bg-white animate-in fade-in">
      <Header title="PLIN" onBack={() => setCurrentScreen('PLINEAR_MENU')} />
      <main className="flex-1 p-6 space-y-6 overflow-y-auto">
        <input 
          className="w-full p-5 border border-gray-200 rounded-2xl outline-none focus:border-sky-400" 
          placeholder="Número de celular o contacto"
        />

        <div className="bg-sky-300 rounded-[2.5rem] p-8 flex justify-between items-center shadow-md">
          <span className="text-4xl font-light">S/ {balancesVisible ? '400.10' : '***'}</span>
          <button onClick={() => setBalancesVisible(!balancesVisible)}>
            <Icons.Eye />
          </button>
        </div>

        <div className="space-y-4 pt-4">
          <h3 className="text-gray-400 font-bold uppercase text-xs tracking-wider">Tus contactos</h3>
          {MOCK_CONTACTS.map(contact => (
            <button 
              key={contact.id} 
              onClick={() => {
                setSelectedContact(contact);
                setCurrentScreen('PLINEAR_DETAILS');
              }}
              className="w-full flex items-center gap-5 py-3 border-b border-gray-50 last:border-0"
            >
              <div className="w-14 h-14 bg-sky-100 rounded-2xl flex items-center justify-center text-sky-600 font-bold text-xl">
                {contact.initials}
              </div>
              <div className="flex-1 text-left">
                <p className="font-bold text-gray-800 text-lg">{contact.name}</p>
                <p className="text-sm text-gray-400">{contact.phone}</p>
              </div>
            </button>
          ))}
        </div>
      </main>
    </div>
  );

  const renderPlinearDetails = () => (
    <div className="flex flex-col h-screen bg-white">
      <Header onBack={() => setCurrentScreen('PLINEAR_CONTACTS')} />
      <main className="flex-1 p-6 flex flex-col">
        <div className="bg-sky-200 rounded-3xl p-6 flex items-center justify-between shadow-sm mb-10">
          <div className="flex items-center gap-5">
             <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-sky-500 font-bold text-xl">
               {selectedContact?.initials}
             </div>
             <div className="text-left">
               <h3 className="text-sky-900 font-bold text-lg">{selectedContact?.name}</h3>
               <p className="text-sky-700/60 font-medium">{selectedContact?.phone}</p>
             </div>
          </div>
          <button className="text-sky-800 font-bold text-sm bg-white/40 px-4 py-2 rounded-xl">Cambiar</button>
        </div>

        <div className="flex-1 space-y-10">
          <div className="space-y-3">
            <p className="text-gray-400 font-bold uppercase text-xs tracking-wider">Importe a enviar</p>
            <div className="text-6xl font-light border-b-2 border-sky-100 pb-4 flex items-baseline">
              <span className="text-3xl font-bold text-gray-400 mr-4">S/</span>
              <input 
                type="number" 
                autoFocus
                className="w-full outline-none text-gray-800 bg-transparent" 
                value={amount === '00.00' ? '' : amount}
                placeholder="00.00"
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-4">
             <p className="text-gray-400 font-bold uppercase text-xs tracking-wider">¿A dónde quieres enviar?</p>
             <div className="grid grid-cols-2 gap-4">
                {['PLIN', 'YAPE', 'AGORA', 'OTROS'].map(wallet => (
                  <button key={wallet} className="flex flex-col items-center gap-2 p-5 border border-gray-100 rounded-3xl active:bg-sky-50 transition-colors">
                     <div className="w-10 h-10 bg-sky-100 rounded-full"></div>
                     <span className="font-bold text-gray-700 text-sm">{wallet}</span>
                  </button>
                ))}
             </div>
          </div>
        </div>

        <div className="pt-6">
          <Button 
            label="Confirmar transacción" 
            onClick={() => {
              setTransactionResult({
                title: '¡Operación exitosa!',
                date: '05 de febrero 2026, 02:15 h',
                details: [
                  { label: 'Destino', value: 'Plin' },
                  { label: 'Beneficiario', value: selectedContact?.name || '' },
                  { label: 'Monto enviado', value: `S/ ${parseFloat(amount).toFixed(2)}` },
                ],
                buttonLabel: 'Compartir constancia'
              });
              setCurrentScreen('SUCCESS');
            }} 
            disabled={!amount || amount === '00.00' || parseFloat(amount) <= 0}
          />
        </div>
      </main>
    </div>
  );

  const renderSuccess = () => (
    <div className="flex flex-col h-screen bg-white">
      <Header onClose={() => setCurrentScreen('HOME')} />
      <main className="flex-1 p-6 flex flex-col">
        <div className="bg-sky-400 rounded-[3rem] p-12 flex flex-col items-center justify-center space-y-6 shadow-xl mb-10">
           <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg">
             <svg className="w-12 h-12 text-sky-400" fill="none" stroke="currentColor" strokeWidth="4" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg>
           </div>
           <div className="text-center">
             <h2 className="text-3xl font-bold text-white">{transactionResult?.title}</h2>
           </div>
        </div>

        <div className="flex-1 space-y-8 px-2">
          <h3 className="text-gray-400 font-bold uppercase text-xs tracking-wider">Resumen</h3>
          <div className="grid grid-cols-1 gap-6">
            {transactionResult?.details.map((detail, idx) => (
              <div key={idx} className="flex justify-between items-center border-b border-gray-50 pb-2">
                <p className="text-gray-500 font-medium">{detail.label}</p>
                <p className="text-gray-900 font-bold">{detail.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-6">
          <Button label="Finalizar" onClick={() => setCurrentScreen('HOME')} />
        </div>
      </main>
    </div>
  );

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen relative overflow-hidden shadow-2xl border-x border-gray-100">
      {showPasswordGate ? renderPasswordGate() : (
        <>
          {currentScreen === 'HOME' && renderHome()}
          {currentScreen === 'PLINEAR_MENU' && renderPlinearMenu()}
          {currentScreen === 'PLINEAR_CONTACTS' && renderPlinearContacts()}
          {currentScreen === 'PLINEAR_DETAILS' && renderPlinearDetails()}
          {currentScreen === 'SUCCESS' && renderSuccess()}
          
          {['SCAN_QR', 'PAY_SERVICES', 'BLOCK_CARD', 'TRANSFER_DESTINATION'].includes(currentScreen) && (
            <div className="flex flex-col h-screen bg-white">
              <Header onBack={() => setCurrentScreen(currentScreen === 'TRANSFER_DESTINATION' ? 'HOME' : 'PLINEAR_MENU')} title={currentScreen.replace('_', ' ').toLowerCase()} />
              <div className="flex-1 flex flex-col items-center justify-center p-10 text-center space-y-6">
                <div className="w-24 h-24 bg-sky-50 rounded-[2rem] flex items-center justify-center text-sky-300">
                  <Icons.Bag />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold text-gray-800">Próximamente</h2>
                  <p className="text-gray-500">Esta sección estará disponible muy pronto. Tu identidad ha sido validada.</p>
                </div>
                <Button label="Regresar" onClick={() => setCurrentScreen('HOME')} variant="outline" />
              </div>
            </div>
          )}
        </>
      )}

      <Modal 
        isOpen={showErrorModal} 
        title={errorMessage.title} 
        message={errorMessage.text} 
        onClose={() => setShowErrorModal(false)} 
      />
    </div>
  );
}
