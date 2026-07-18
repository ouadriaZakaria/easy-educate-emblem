import { useState } from "react";
import { Shell } from "@/components/layout/shell";
import { useApp } from "@/context/AppContext";
import { Receipt, Search, Download, Printer } from "lucide-react";
import { EntityLink } from "@/components/shared/EntityLink";
import { PaymentModal } from "@/components/modals/PaymentModal";
import { ReceiptModal } from "@/components/modals/ReceiptModal";

export default function Payments() {
  const { payments, students, classes, enrollments } = useApp();
  const [searchTerm, setSearchTerm] = useState("");
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [receiptModalPaymentId, setReceiptModalPaymentId] = useState("");

  const formatDZD = (amount: number) => {
    return new Intl.NumberFormat('fr-DZ', { style: 'currency', currency: 'DZD' }).format(amount);
  };

  const filteredPayments = payments.filter(p => p.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()));

  // Aggregate stats
  const totalCollected = payments.reduce((sum, p) => sum + p.amount, 0);
  const overdueAmount = enrollments.filter(e => e.status === 'overdue' || e.status === 'partial')
                                   .reduce((sum, e) => sum + (e.totalAmount - e.amountPaid), 0);

  return (
    <Shell>
      <div className="py-6 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Paiements & Trésorerie</h1>
            <p className="text-slate-500 text-sm mt-1">Suivez les encaissements et les impayés.</p>
          </div>
          <button 
            onClick={() => setIsPaymentModalOpen(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition"
          >
            Enregistrer Paiement
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
           <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm border-l-4 border-l-emerald-500">
             <p className="text-sm font-medium text-slate-500 mb-1">Total encaissé (global)</p>
             <h3 className="text-2xl font-bold text-slate-900">{formatDZD(totalCollected)}</h3>
           </div>
           <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm border-l-4 border-l-red-500">
             <p className="text-sm font-medium text-slate-500 mb-1">Total impayés / retards</p>
             <h3 className="text-2xl font-bold text-slate-900">{formatDZD(overdueAmount)}</h3>
           </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50">
            <h3 className="font-semibold text-slate-900">Historique des reçus</h3>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="N° de reçu..." 
                className="w-full pl-9 pr-4 py-1.5 rounded-md border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 font-medium">N° Reçu</th>
                  <th className="px-6 py-3 font-medium">Date</th>
                  <th className="px-6 py-3 font-medium">Étudiant</th>
                  <th className="px-6 py-3 font-medium">Classe concernée</th>
                  <th className="px-6 py-3 font-medium text-right">Montant</th>
                  <th className="px-6 py-3 font-medium text-center">Méthode</th>
                  <th className="px-6 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPayments.map(payment => {
                  const student = students.find(s => s.id === payment.studentId);
                  const cls = classes.find(c => c.id === payment.classId);
                  
                  return (
                    <tr key={payment.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-mono text-xs font-medium">{payment.receiptNumber}</td>
                      <td className="px-6 py-4 text-slate-600">{new Date(payment.date).toLocaleDateString('fr-FR')}</td>
                      <td className="px-6 py-4">
                        <EntityLink type="student" id={student?.id || ''} name={`${student?.firstName} ${student?.lastName}`} />
                      </td>
                      <td className="px-6 py-4 text-slate-600">{cls?.name}</td>
                      <td className="px-6 py-4 font-bold text-slate-900 text-right">{formatDZD(payment.amount)}</td>
                      <td className="px-6 py-4 text-center">
                        <span className={`inline-flex px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${payment.method === 'cash' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'}`}>
                          {payment.method}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button onClick={() => setReceiptModalPaymentId(payment.id)} className="text-slate-500 hover:text-blue-600 flex items-center gap-1 text-xs font-medium ml-auto">
                          <Receipt className="w-4 h-4" /> Voir reçu
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      <PaymentModal open={isPaymentModalOpen} onOpenChange={setIsPaymentModalOpen} />
      
      {receiptModalPaymentId && (
        <ReceiptModal open={true} onOpenChange={() => setReceiptModalPaymentId("")} paymentId={receiptModalPaymentId} />
      )}
    </Shell>
  );
}
