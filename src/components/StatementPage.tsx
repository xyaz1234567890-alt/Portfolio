import React from 'react';
import { BankLogo } from './BankLogo';
import { StatementData } from '../data/statementData';

interface StatementPageProps {
  data: StatementData;
  pageIndex: number;
}

export const StatementPage: React.FC<StatementPageProps> = ({
  data,
  pageIndex
}) => {
  const page = data.pages[pageIndex];
  if (!page) return null;

  const isFirstPage = pageIndex === 0;
  const isLastPage = pageIndex === data.pages.length - 1;

  return (
    <div
      id={`statement-page-${page.pageNumber}`}
      className={`statement-sheet bg-white text-black font-sans w-full max-w-[820px] mx-auto p-2.5 sm:px-8 ${isFirstPage ? 'sm:pt-6' : 'sm:pt-2'} sm:pb-2 print:shadow-none print:px-[18px] print:py-[14px] print:max-w-none print:w-full print:min-h-0 flex flex-col justify-between relative box-border m-0 print:m-0 print:break-after-page text-[10px] sm:text-[12px] print:text-[9px] leading-snug print:leading-tight overflow-hidden`}
      style={{
        fontFamily: 'Arial, Helvetica, sans-serif'
      }}
    >
      {/* Top Section */}
      <div className="w-full">
        {isFirstPage && (
          <div className="mb-2 sm:mb-4 print:mb-1.5 w-full">
            {/* Logo */}
            <div className="flex justify-center mb-2.5 sm:mb-5 print:mb-1.5 print:scale-[0.72] print:origin-top">
              <BankLogo />
            </div>

            {/* Statement Title */}
            <div className="text-[10px] xs:text-[11.5px] sm:text-[13.5px] print:text-[10px] font-normal mb-2 sm:mb-3 print:mb-1 text-black">
              <p className="break-words">
                Statement for A/c <span className="font-normal">{data.accountNo}</span> Between <span className="font-normal">{data.startDate}</span> and <span className="font-normal">{data.endDate}</span>
              </p>
            </div>

            {/* Account & Branch Details (Sleeping Landscape Rectangles Side-by-Side) */}
            <div className="grid grid-cols-2 gap-2 sm:gap-4 print:gap-1.5 mb-3 sm:mb-4 print:mb-1.5 w-full">
              {/* Left Sleeping Rectangle: Client Details */}
              <div className="border border-black rounded-[8px] sm:rounded-[10px] print:rounded-[6px] p-2 sm:p-3 print:p-1.5 text-[9px] xs:text-[10px] sm:text-[11.5px] print:text-[8px] bg-white flex flex-col justify-center">
                <div className="grid grid-cols-[55px_1fr] xs:grid-cols-[68px_1fr] sm:grid-cols-[82px_1fr] print:grid-cols-[48px_1fr] gap-x-1.5 gap-y-0.5 print:gap-y-0 items-baseline">
                  <span className="text-black font-normal">Client Code</span>
                  <span className="text-black font-normal truncate">{data.clientInfo.clientCode}</span>

                  <span className="text-black font-normal">Name</span>
                  <span className="text-black font-normal break-words leading-tight">{data.clientInfo.name}</span>

                  <span className="text-black font-normal">Address</span>
                  <span className="text-black font-normal leading-tight break-words">
                    {data.clientInfo.addressLines.join(', ')}
                  </span>

                  <span className="text-black font-normal">Phone</span>
                  <span className="text-black font-normal truncate">{data.clientInfo.phone}</span>
                </div>
              </div>

              {/* Right Sleeping Rectangle: Branch Details */}
              <div className="border border-black rounded-[8px] sm:rounded-[10px] print:rounded-[6px] p-2 sm:p-3 print:p-1.5 text-[9px] xs:text-[10px] sm:text-[11.5px] print:text-[8px] bg-white flex flex-col justify-center">
                <div className="grid grid-cols-[60px_1fr] xs:grid-cols-[72px_1fr] sm:grid-cols-[88px_1fr] print:grid-cols-[52px_1fr] gap-x-1.5 gap-y-0.5 print:gap-y-0 items-baseline">
                  <span className="text-black font-normal">Branch Code</span>
                  <span className="text-black font-normal truncate">{data.branchInfo.branchCode}</span>

                  <span className="text-black font-normal">Branch Name</span>
                  <span className="text-black font-normal break-words leading-tight">{data.branchInfo.branchName}</span>

                  <span className="text-black font-normal">Address</span>
                  <span className="text-black font-normal leading-tight break-words">
                    {data.branchInfo.addressLines.join(', ')}
                  </span>

                  <span className="text-black font-normal">IFSC Code</span>
                  <span className="text-black font-normal truncate">{data.branchInfo.ifscCode}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Transactions Table - 100% full width without horizontal scrolling */}
        <div className="w-full">
          {/* Table Header with top and bottom black borders */}
          <div className="statement-table-header border-t-[1.5px] border-b-[1.5px] border-black py-1 print:py-0.5 px-0.5 grid grid-cols-[52px_1fr_48px_48px_54px] xs:grid-cols-[58px_1fr_56px_56px_62px] sm:grid-cols-[78px_1fr_88px_88px_92px] print:grid-cols-[62px_1fr_68px_68px_72px] items-center font-normal text-[8.5px] xs:text-[9.5px] sm:text-[12px] print:text-[9px] text-black">
            <div>Date</div>
            <div>Particulars</div>
            <div className="text-right">Withdrawals</div>
            <div className="text-right">Deposits</div>
            <div className="text-right">Balance</div>
          </div>

          {/* Opening Balance (Page 1 only) */}
          {page.hasOpeningBalance && (
            <div className="grid grid-cols-[52px_1fr_48px_48px_54px] xs:grid-cols-[58px_1fr_56px_56px_62px] sm:grid-cols-[78px_1fr_88px_88px_92px] print:grid-cols-[62px_1fr_68px_68px_72px] py-1 print:py-0.5 px-0.5 text-[8.5px] xs:text-[9.5px] sm:text-[12px] print:text-[9px] text-black items-start">
              <div></div>
              <div className="text-right pr-2 sm:pr-6 font-normal">Opening Balance</div>
              <div></div>
              <div></div>
              <div className="text-right font-normal">
                {data.openingBalance}
              </div>
            </div>
          )}

          {/* Transaction Rows */}
          <div className="divide-y-0">
            {page.transactions.map((tx, txIdx) => (
              <div
                key={tx.id || txIdx}
                className="statement-tx-row grid grid-cols-[52px_1fr_48px_48px_54px] xs:grid-cols-[58px_1fr_56px_56px_62px] sm:grid-cols-[78px_1fr_88px_88px_92px] print:grid-cols-[62px_1fr_68px_68px_72px] py-[2.5px] sm:py-[3.2px] print:py-[1px] px-0.5 text-[8px] xs:text-[9px] sm:text-[11.5px] print:text-[8.5px] text-black items-start"
              >
                {/* Date */}
                <div className="whitespace-nowrap pt-[1px] font-normal leading-tight">
                  {tx.date}
                </div>

                {/* Particulars */}
                <div className="pr-1 sm:pr-2 leading-[1.2] sm:leading-[1.3] pt-[1px] break-words whitespace-pre-line overflow-hidden">
                  {tx.particulars}
                </div>

                {/* Withdrawals */}
                <div className="text-right pt-[1px] whitespace-nowrap">
                  {tx.withdrawals || ''}
                </div>

                {/* Deposits */}
                <div className="text-right pt-[1px] whitespace-nowrap">
                  {tx.deposits || ''}
                </div>

                {/* Balance */}
                <div className="text-right pt-[1px] font-normal whitespace-nowrap">
                  {tx.balance}
                </div>
              </div>
            ))}
          </div>

          {/* Closing Balance (Page 13 only) */}
          {page.hasClosingBalance && (
            <div className="grid grid-cols-[52px_1fr_48px_48px_54px] xs:grid-cols-[58px_1fr_56px_56px_62px] sm:grid-cols-[78px_1fr_88px_88px_92px] print:grid-cols-[62px_1fr_68px_68px_72px] py-1.5 print:py-0.5 px-0.5 text-[8.5px] xs:text-[9.5px] sm:text-[12px] print:text-[9px] text-black items-start mt-2 print:mt-1">
              <div></div>
              <div className="text-right pr-2 sm:pr-6 font-normal">Closing Balance</div>
              <div></div>
              <div></div>
              <div className="text-right font-normal">
                {data.closingBalance}
              </div>
            </div>
          )}

          {/* Statutory Note on Last Page */}
          {isLastPage && (
            <div className="mt-4 sm:mt-5 print:mt-2 pt-2 print:pt-1 text-[8px] xs:text-[9px] sm:text-[10.5px] print:text-[7.5px] leading-relaxed print:leading-snug text-black font-normal border-t border-black/80">
              This is an auto-generated e-statement and the statement is for your reference only. For any statutory requirements, you may please contact Home Branch for a Signed Statement
            </div>
          )}
        </div>
      </div>

      {/* Bottom Footer with Page X of Y */}
      <div className="mt-2 sm:mt-3 print:mt-1 pt-1 print:pt-0 flex justify-end text-[8.5px] xs:text-[9.5px] sm:text-[11px] print:text-[8.5px] text-black font-normal select-none">
        <span>
          Page {page.pageNumber} of {data.pages.length}
        </span>
      </div>
    </div>
  );
};

