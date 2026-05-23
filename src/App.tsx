/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Compass,
  Calendar,
  ChevronRight,
  Plus,
  Trash2,
  AlertTriangle,
  CheckCircle,
  Check,
  Droplets,
  Car,
  Sliders,
  Sparkles,
  Info,
  DollarSign,
  Utensils,
  Backpack,
  AlertCircle,
  HelpCircle,
  Eye,
  PlusCircle,
  CheckSquare,
  ShieldAlert,
  Users,
  Map,
  X,
  FileText,
  Coins
} from 'lucide-react';

import { Stopover, DayPlan, BudgetItem, PackingItem } from './types';
import { INITIAL_DAY_PLANS, INITIAL_PACKING_LIST, DEFAULT_BUDGET_ITEMS, SUGGESTED_MISSED_PLACES } from './data/itinerary';

// Dynamic Import-safe Reference to Generated Banner
// @ts-ignore
import julyTripBanner from './assets/images/july_trip_banner_1779532457587.png';

export default function App() {
  // --- Persistent State Hooks ---
  const [dayPlans, setDayPlans] = useState<DayPlan[]>(() => {
    const saved = localStorage.getItem('our_july_trip_plans');
    return saved ? JSON.parse(saved) : INITIAL_DAY_PLANS;
  });

  const [budgetItems, setBudgetItems] = useState<BudgetItem[]>(() => {
    const saved = localStorage.getItem('our_july_trip_budget');
    return saved ? JSON.parse(saved) : DEFAULT_BUDGET_ITEMS;
  });

  const [packingList, setPackingList] = useState<PackingItem[]>(() => {
    const saved = localStorage.getItem('our_july_trip_packing');
    return saved ? JSON.parse(saved) : INITIAL_PACKING_LIST;
  });

  const [maxBudget, setMaxBudget] = useState<number>(() => {
    const saved = localStorage.getItem('our_july_trip_max_budget');
    return saved ? Number(saved) : 45000;
  });

  // Travelers Group Sizing & Names
  const [groupMembers, setGroupMembers] = useState<string[]>(() => {
    const saved = localStorage.getItem('our_july_trip_group_members');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    // Default 11 names
    return ["Naresh ", "Siva", "JayRaj", "SaiBalla", "Rajesh", "Naresh Y", "Sairam", "Pramod", "Sudheer", "Syam", "Sriram"];
  });

  const numMembers = groupMembers.length;

  // --- Trip Start Date & Date Calculation Helpers ---
  const [tripStartDate, setTripStartDate] = useState<string>(() => {
    const saved = localStorage.getItem('our_july_trip_start_date');
    return saved ? saved : '2026-07-03';
  });

  useEffect(() => {
    localStorage.setItem('our_july_trip_start_date', tripStartDate);
  }, [tripStartDate]);

  const getDayDate = (dayNum: number) => {
    const sDate = new Date(tripStartDate);
    if (isNaN(sDate.getTime())) return '';
    sDate.setDate(sDate.getDate() + (dayNum - 1));
    return sDate.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getDayShortDate = (dayNum: number) => {
    const sDate = new Date(tripStartDate);
    if (isNaN(sDate.getTime())) return '';
    sDate.setDate(sDate.getDate() + (dayNum - 1));
    return sDate.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  // --- UI Interactivity State ---
  const [activeDay, setActiveDay] = useState<number>(1);
  const [activeStop, setActiveStop] = useState<string | null>(null);
  
  // Custom Expense Form State
  const [expenseName, setExpenseName] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');
  const [expenseCategory, setExpenseCategory] = useState<'Fuel' | 'Food' | 'Stay' | 'Tickets' | 'Shopping' | 'Misc'>('Fuel');
  const [expenseDay, setExpenseDay] = useState<number>(1);
  const [expenseNotes, setExpenseNotes] = useState('');

  // Splitwise Form States
  const [expensePayer, setExpensePayer] = useState<string>('Sriram (You)');
  const [expenseSplitWith, setExpenseSplitWith] = useState<string[]>([]);
  const [expenseSplitType, setExpenseSplitType] = useState<'equal' | 'custom'>('equal');
  const [expenseCustomShares, setExpenseCustomShares] = useState<{ [memberName: string]: string }>({});

  // Editing stopover expected price state
  const [editingStopId, setEditingStopId] = useState<string | null>(null);
  const [editingPriceVal, setEditingPriceVal] = useState<string>('');

  // Packing list state filters
  const [packingFilter, setPackingFilter] = useState<'All' | 'Packed' | 'Unpacked'>('All');
  const [newItemText, setNewItemText] = useState('');
  const [newItemCat, setNewItemCat] = useState<'Clothing' | 'Electronics' | 'Documents' | 'First Aid' | 'Toiletries' | 'Monsoon Gear'>('Monsoon Gear');

  // Sync to LocalStorage on every change
  useEffect(() => {
    localStorage.setItem('our_july_trip_plans', JSON.stringify(dayPlans));
  }, [dayPlans]);

  useEffect(() => {
    localStorage.setItem('our_july_trip_budget', JSON.stringify(budgetItems));
  }, [budgetItems]);

  useEffect(() => {
    localStorage.setItem('our_july_trip_packing', JSON.stringify(packingList));
  }, [packingList]);

  useEffect(() => {
    localStorage.setItem('our_july_trip_max_budget', maxBudget.toString());
  }, [maxBudget]);

  useEffect(() => {
    localStorage.setItem('our_july_trip_group_members', JSON.stringify(groupMembers));
    localStorage.setItem('our_july_trip_members_count', numMembers.toString());
  }, [groupMembers, numMembers]);

  // Initial Stopover trigger
  useEffect(() => {
    if (dayPlans[activeDay - 1]?.stops?.length > 0) {
      setActiveStop(dayPlans[activeDay - 1].stops[0].id);
    } else {
      setActiveStop(null);
    }
  }, [activeDay, dayPlans]);

  // --- Dynamic Stats Calculations ---
  const totalStopsCount = dayPlans.reduce((acc, d) => acc + d.stops.length, 0);
  const totalDistanceKm = dayPlans.reduce((acc, d) => {
    return acc + d.stops.reduce((sAcc, s) => {
      if (!s.distance) return sAcc;
      const parsed = parseInt(s.distance.replace(/[^0-9]/g, ''), 10);
      return sAcc + (isNaN(parsed) ? 0 : parsed);
    }, 0);
  }, 0);

  const totalSpent = budgetItems.reduce((acc, b) => acc + b.amount, 0);
  const remainingBudget = maxBudget - totalSpent;
  const spendPercentage = Math.min((totalSpent / maxBudget) * 100, 100);

  const categoryTotals = {
    Fuel: budgetItems.filter(b => b.category === 'Fuel').reduce((a, c) => a + c.amount, 0),
    Food: budgetItems.filter(b => b.category === 'Food').reduce((a, c) => a + c.amount, 0),
    Stay: budgetItems.filter(b => b.category === 'Stay').reduce((a, c) => a + c.amount, 0),
    Tickets: budgetItems.filter(b => b.category === 'Tickets').reduce((a, c) => a + c.amount, 0),
    Shopping: budgetItems.filter(b => b.category === 'Shopping').reduce((a, c) => a + c.amount, 0),
    Misc: budgetItems.filter(b => b.category === 'Misc').reduce((a, c) => a + c.amount, 0),
  };

  // --- Map Coordinates and Paths mapping ---
  // We arrange coordinates (0-100 x,y representing grid pixels) for beautiful visual rendering of roadmap nodes
  const roadmapPoints = [
    { id: 'start_hyd', name: 'Hyderabad', label: 'Hyderabad (Start)', day: 1, x: 26, y: 15, tag: 'City hub' },
    { id: 'chikka', name: 'Chikkamagaluru', label: 'Chikkamagaluru', day: 1, x: 20, y: 36, tag: 'Coffee peaks' },
    { id: 'netra', name: 'Netravati', label: 'Netravati Ridge', day: 1, x: 13, y: 44, tag: 'Wet Trek' },
    { id: 'dharma', name: 'Dharmasthala', label: 'Dharmasthala Temple', day: 1, x: 12, y: 53, tag: 'Sacred center' },
    { id: 'coorg', name: 'Coorg', label: 'Coorg Foothills', day: 1, x: 19, y: 62, tag: 'Mist highlands' },
    { id: 'madikeri', name: 'Madikeri Fort', label: 'Madikeri Fort', day: 2, x: 25, y: 66, tag: 'Heritage' },
    { id: 'kushalnagar', name: 'Kushalnagar', label: 'Namdroling Golden Temple', day: 2, x: 33, y: 65, tag: 'Tibetan Sanctuary' },
    { id: 'wayanad', name: 'Wayanad', label: 'Wayanad Evergreen Trails', day: 2, x: 34, y: 77, tag: 'Bamboo Forests' },
    { id: 'ooty', name: 'Ooty', label: 'Ooty 36-Hairpins', day: 2, x: 45, y: 75, tag: 'Tea peaks' },
    { id: 'kodaikanal', name: 'Kodaikanal', label: 'Kodaikanal Lake Rim', day: 3, x: 56, y: 83, tag: 'Princess of Hills' },
    { id: 'kolukkumalai', name: 'Kolukkumalai', label: 'Kolukkumalai Sunrise', day: 4, x: 67, y: 86, tag: 'Highest Tea Estate' },
    { id: 'munnar', name: 'Munnar', label: 'Munnar Valleys', day: 4, x: 73, y: 84, tag: 'Emerald rolling hills' },
    { id: 'kattadippara', name: 'Kattadippara', label: 'Kattadippara Rock View', day: 4, x: 80, y: 89, tag: 'High Winds' },
    { id: 'athirappilly', name: 'Athirappilly', label: 'Athirappilly Falls', day: 4, x: 70, y: 94, tag: 'Niagara of India' },
    { id: 'guruvayur', name: 'Guruvayur', label: 'Guruvayur Temple', day: 5, x: 58, y: 92, tag: 'Vedic chants' },
    { id: 'bandipur', name: 'Bandipur', label: 'Bandipur Reserve', day: 6, x: 45, y: 59, tag: 'Elephant reserve' },
    { id: 'mysuru', name: 'Mysuru', label: 'Mysuru Royal Palace', day: 6, x: 40, y: 48, tag: 'Illuminated Palace' },
    { id: 'nandi_hills', name: 'Nandi Hills', label: 'Nandi Hills Summit', day: 7, x: 48, y: 32, tag: 'Misty Dawn' },
    { id: 'end_hyd', name: 'Hyderabad Return', label: 'Hyderabad (End)', day: 7, x: 26, y: 15, tag: 'Arrival home' }
  ];

  // Helper: Find which day a coordinate map pin belongs to
  const getRoadmapPointsForDay = (dayNum: number) => {
    return roadmapPoints.filter(p => p.day === dayNum);
  };

  // --- Interactive Actions ---
  // Form add custom budget item
  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expenseName || !expenseAmount) return;
    const itemAmt = Number(expenseAmount);
    if (isNaN(itemAmt) || itemAmt <= 0) return;

    // Determine split list - if empty, defaults to everyone in the group
    const splitMembers = expenseSplitWith.length > 0 ? expenseSplitWith : [...groupMembers];

    // Determine custom shares if custom type is selected
    let finalCustomShares: { [mName: string]: number } | undefined = undefined;
    if (expenseSplitType === 'custom') {
      finalCustomShares = {};
      groupMembers.forEach(m => {
        finalCustomShares![m] = parseFloat(expenseCustomShares[m]) || 0;
      });
    }

    const newItem: BudgetItem = {
      id: 'custom_' + Date.now().toString(),
      name: expenseName,
      amount: itemAmt,
      category: expenseCategory,
      dayNumber: expenseDay,
      notes: expenseNotes || undefined,
      payer: expensePayer || groupMembers[0] || 'Sriram (You)',
      splitWith: splitMembers,
      splitType: expenseSplitType,
      customShares: finalCustomShares
    };

    setBudgetItems(prev => [...prev, newItem]);
    
    // Reset Form Fields
    setExpenseName('');
    setExpenseAmount('');
    setExpenseNotes('');
    setExpenseSplitWith([]);
    setExpenseCustomShares({});
    setExpenseSplitType('equal');
  };

  // Delete budget item
  const handleDeleteExpense = (id: string) => {
    setBudgetItems(prev => prev.filter(item => item.id !== id));
  };

  // Add a suggested "missed" place to the itinerary
  const handleAddSuggestedPlace = (dayNumber: number, place: Stopover) => {
    setDayPlans(prevPlans => {
      const updated = prevPlans.map(plan => {
        if (plan.dayNumber === dayNumber) {
          // Check if it's already added to avoid duplicates
          if (plan.stops.some(s => s.id === place.id)) {
            return plan;
          }
          return {
            ...plan,
            stops: [...plan.stops, { ...place, isSuggested: false }] // remove suggested flag so it acts as standard stop
          };
        }
        return plan;
      });
      return updated;
    });

    // Also inject estimated price of the added place into the budget log!
    const newBudgetItem: BudgetItem = {
      id: 'suggest_budget_' + place.id,
      dayNumber: dayNumber,
      category: 'Tickets',
      name: `Added Stop: ${place.name} Entry/Costs`,
      amount: place.expectedPrice,
      notes: `Suggested place dynamically included on Day ${dayNumber}`
    };
    setBudgetItems(prev => [...prev, newBudgetItem]);
    setActiveStop(place.id);
  };

  // Remove a stopover entirely from itinerary
  const handleRemoveStopover = (dayNumber: number, stopId: string, expectedPrice: number) => {
    setDayPlans(prev => {
      return prev.map(plan => {
        if (plan.dayNumber === dayNumber) {
          const updatedStops = plan.stops.filter(s => s.id !== stopId);
          return { ...plan, stops: updatedStops };
        }
        return plan;
      });
    });

    // Also remove the associated automatically logged ticket budget if any
    setBudgetItems(prev => prev.filter(item => item.id !== 'suggest_budget_' + stopId));
    setActiveStop(null);
  };

  // Edit stop expected price directly
  const handleStartEditingPrice = (stopId: string, currentPrice: number) => {
    setEditingStopId(stopId);
    setEditingPriceVal(currentPrice.toString());
  };

  const handleSavePriceEdit = (dayNumber: number, stopId: string) => {
    const updatedPrice = Number(editingPriceVal);
    if (isNaN(updatedPrice)) return;

    setDayPlans(prev => {
      return prev.map(plan => {
        if (plan.dayNumber === dayNumber) {
          const updatedStops = plan.stops.map(s => {
            if (s.id === stopId) {
              return { ...s, expectedPrice: updatedPrice };
            }
            return s;
          });
          return { ...plan, stops: updatedStops };
        }
        return plan;
      });
    });

    // Sync budget item for that suggested stop if it stands
    setBudgetItems(prev => {
      return prev.map(item => {
        if (item.id === 'suggest_budget_' + stopId) {
          return { ...item, amount: updatedPrice };
        }
        return item;
      });
    });

    setEditingStopId(null);
  };

  // --- Group Sizing & Pre-booking ledger integration ---
  const calculateGroupBookingCost = (stop: Stopover, members: number) => {
    if (!stop.bookingNeeded) return 0;
    if (stop.id === 's_ko_kol') {
      // 4x4 jeeps take max 6 tourists per vehicle
      const jeepsNeeded = Math.ceil(members / 6);
      return jeepsNeeded * (stop.bookingFeePerMember || 2500);
    }
    if (stop.bookingFeeType === 'Fixed/Vehicle') {
      return stop.bookingFeePerMember || 0;
    }
    return (stop.bookingFeePerMember || 0) * members;
  };

  const handleSyncBookingToBudget = (stop: Stopover) => {
    const cost = calculateGroupBookingCost(stop, numMembers);
    const bookingId = `booking_fee_${stop.id}`;
    
    setBudgetItems(prev => {
      const exists = prev.some(item => item.id === bookingId);
      if (exists) {
        return prev.map(item => item.id === bookingId ? { ...item, amount: cost, name: `📊 Booking: ${stop.name} (${numMembers} Seats)` } : item);
      } else {
        const newItem: BudgetItem = {
          id: bookingId,
          dayNumber: undefined,
          category: 'Tickets',
          name: `📊 Booking: ${stop.name} (${numMembers} Seats)`,
          amount: cost,
          notes: `${numMembers} members group ticket booking. Window: ${stop.bookingWindow || ''}`
        };
        return [...prev, newItem];
      }
    });
  };

  const handleUnsyncBookingFromBudget = (stopId: string) => {
    setBudgetItems(prev => prev.filter(item => item.id !== `booking_fee_${stopId}`));
  };

  // --- Splitwise Core Calculation Algorithms ---
  const calculateSplitwiseBalances = () => {
    const balances: { [memberName: string]: number } = {};
    groupMembers.forEach(m => {
      balances[m] = 0;
    });

    budgetItems.forEach(item => {
      const amount = item.amount;
      const payer = item.payer || groupMembers[0] || 'Sriram (You)';
      
      if (balances[payer] === undefined) {
        balances[payer] = 0;
      }

      // Filter sharers to only those currently in groupMembers
      const sharersList = item.splitWith && item.splitWith.length > 0 
        ? item.splitWith.filter(m => groupMembers.includes(m)) 
        : [...groupMembers];

      if (sharersList.length === 0) return;

      if (item.splitType === 'custom') {
        const shares = item.customShares || {};
        balances[payer] += amount;
        groupMembers.forEach(m => {
          const due = shares[m] || 0;
          balances[m] -= due;
        });
      } else {
        // Equal split
        const sharePrice = amount / sharersList.length;
        balances[payer] += amount;
        sharersList.forEach(m => {
          balances[m] -= sharePrice;
        });
      }
    });

    return balances;
  };

  const calculateSettlements = (balances: { [memberName: string]: number }) => {
    const debtors: { member: string; balance: number }[] = [];
    const creditors: { member: string; balance: number }[] = [];

    Object.entries(balances).forEach(([member, bal]) => {
      if (Math.abs(bal) < 0.05) return;
      if (bal < 0) {
        debtors.push({ member, balance: bal });
      } else {
        creditors.push({ member, balance: bal });
      }
    });

    debtors.sort((a, b) => a.balance - b.balance);
    creditors.sort((a, b) => b.balance - a.balance);

    const transactions: { from: string; to: string; amount: number }[] = [];
    const activeDebtors = debtors.map(d => ({ ...d }));
    const activeCreditors = creditors.map(c => ({ ...c }));

    let dIdx = 0;
    let cIdx = 0;

    while (dIdx < activeDebtors.length && cIdx < activeCreditors.length) {
      const debtor = activeDebtors[dIdx];
      const creditor = activeCreditors[cIdx];

      const amountToSettle = Math.min(Math.abs(debtor.balance), creditor.balance);
      
      if (amountToSettle > 0.01) {
        transactions.push({
          from: debtor.member,
          to: creditor.member,
          amount: Math.round(amountToSettle * 100) / 100
        });
      }

      debtor.balance += amountToSettle;
      creditor.balance -= amountToSettle;

      if (Math.abs(debtor.balance) < 0.05) {
        dIdx++;
      }
      if (Math.abs(creditor.balance) < 0.05) {
        cIdx++;
      }
    }

    return transactions;
  };

  const handleUpdateMemberName = (oldName: string, newName: string) => {
    if (!newName.trim() || oldName === newName) return;
    const finalNewName = newName.trim();
    
    if (groupMembers.includes(finalNewName)) return;

    setGroupMembers(prev => prev.map(m => m === oldName ? finalNewName : m));

    if (expensePayer === oldName) {
      setExpensePayer(finalNewName);
    }

    setBudgetItems(prev => prev.map(item => {
      const updatedItem = { ...item };
      
      if (updatedItem.payer === oldName) {
        updatedItem.payer = finalNewName;
      }
      
      if (updatedItem.splitWith) {
        updatedItem.splitWith = updatedItem.splitWith.map(s => s === oldName ? finalNewName : s);
      }
      
      if (updatedItem.customShares && updatedItem.customShares[oldName] !== undefined) {
        const val = updatedItem.customShares[oldName];
        const nextCustomShares = { ...updatedItem.customShares };
        delete nextCustomShares[oldName];
        nextCustomShares[finalNewName] = val;
        updatedItem.customShares = nextCustomShares;
      }

      return updatedItem;
    }));
  };

  const handleAddNewMember = (name: string) => {
    if (!name.trim()) return;
    const cleanName = name.trim();
    if (groupMembers.includes(cleanName)) return;

    setGroupMembers(prev => [...prev, cleanName]);
  };

  const handleRemoveMember = (name: string) => {
    if (groupMembers.length <= 1) return;
    
    const remaining = groupMembers.filter(m => m !== name);
    setGroupMembers(remaining);
    
    if (expensePayer === name) {
      setExpensePayer(remaining[0] || 'Sriram (You)');
    }

    setBudgetItems(prev => prev.map(item => {
      const updatedItem = { ...item };
      
      if (updatedItem.payer === name) {
        updatedItem.payer = remaining[0] || 'Sriram (You)';
      }

      if (updatedItem.splitWith) {
        updatedItem.splitWith = updatedItem.splitWith.filter(s => s !== name);
      }

      if (updatedItem.customShares && updatedItem.customShares[name] !== undefined) {
        const nextShares = { ...updatedItem.customShares };
        delete nextShares[name];
        updatedItem.customShares = nextShares;
      }

      return updatedItem;
    }));
  };

  // Packing list interaction
  const togglePackingItem = (id: string) => {
    setPackingList(prev => prev.map(item => {
      if (item.id === id) return { ...item, packed: !item.packed };
      return item;
    }));
  };

  const handleAddPackingItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemText.trim()) return;

    const newItem: PackingItem = {
      id: 'pack_' + Date.now().toString(),
      item: newItemText.trim(),
      category: newItemCat,
      packed: false
    };

    setPackingList(prev => [...prev, newItem]);
    setNewItemText('');
  };

  const handleDeletePackingItem = (id: string) => {
    setPackingList(prev => prev.filter(item => item.id !== id));
  };

  // Reset core states to defaults in local storage
  const handleResetTrip = () => {
    if (window.confirm("Are you sure you want to reset all custom edits, added places, and budget items back to the original July Trip itinerary?")) {
      localStorage.removeItem('our_july_trip_plans');
      localStorage.removeItem('our_july_trip_budget');
      localStorage.removeItem('our_july_trip_packing');
      localStorage.removeItem('our_july_trip_max_budget');
      localStorage.removeItem('our_july_trip_start_date');
      setDayPlans(INITIAL_DAY_PLANS);
      setBudgetItems(DEFAULT_BUDGET_ITEMS);
      setPackingList(INITIAL_PACKING_LIST);
      setMaxBudget(45000);
      setTripStartDate('2026-07-03');
      setActiveDay(1);
    }
  };

  // Filter packing items
  const filteredPackingList = packingList.filter(item => {
    if (packingFilter === 'Packed') return item.packed;
    if (packingFilter === 'Unpacked') return !item.packed;
    return true;
  });

  const activeDayPlan = dayPlans[activeDay - 1];
  const activeStopData = activeDayPlan?.stops.find(s => s.id === activeStop);

  return (
    <div className="min-h-screen bg-[#F4F7F2] text-[#1B4332] font-sans antialiased pb-20">
      
      {/* High Density Theme Header */}
      <header className="bg-[#1B4332] text-white flex flex-col md:flex-row items-center justify-between px-6 md:px-8 py-4 md:py-0 md:h-20 shadow-lg border-b border-[#FB8500]">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="w-12 h-12 bg-[#FB8500] rounded-lg flex items-center justify-center font-bold text-2xl text-white shadow-md">JT</div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white font-display">Our July Trip</h1>
            <p className="text-xs opacity-90 uppercase tracking-widest font-semibold text-green-100">
              {getDayShortDate(1)} – {getDayShortDate(7)}, {new Date(tripStartDate).getFullYear() || 2026} • 7 Days • Monsoon Special
            </p>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center mt-4 md:mt-0 gap-6 md:gap-8 w-full md:w-auto justify-between md:justify-end">
          <div className="text-right border-l md:border-l-0 md:border-r border-white/20 pl-4 md:pl-0 md:pr-8">
            <p className="text-[10px] uppercase opacity-65 font-mono">Est. Budget</p>
            <p className="text-xl font-bold text-[#FB8500] font-mono">₹78,500</p>
          </div>
          <div className="text-right border-l md:border-l-0 md:border-r border-white/20 pl-4 md:pl-0 md:pr-8">
            <p className="text-[10px] uppercase opacity-65 font-mono">Distance</p>
            <p className="text-xl font-bold font-mono text-white">~{totalDistanceKm} km</p>
          </div>
          <div className="text-right pl-4 md:pl-0">
            <p className="text-[10px] uppercase opacity-65 font-mono">Status</p>
            <p className="text-sm font-semibold text-green-400 uppercase tracking-wide">Ready to Go</p>
          </div>
        </div>
      </header>

      {/* Hero Scenic Banner (Slightly shorter for high density layout) */}
      <div className="relative w-full bg-[#1B4332] h-48 md:h-56 overflow-hidden shadow-sm">
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B4332]/90 via-transparent to-black/50 z-10" />
        
        {/* Our July Trip Custom Generated Image */}
        <img
          src={julyTripBanner}
          alt="Our July Trip Scenic Route Banner"
          className="w-full h-full object-cover object-center opacity-85 scale-102 transition-transform duration-700"
          referrerPolicy="no-referrer"
          id="hero-banner-image"
        />

        <div className="absolute bottom-0 inset-x-0 z-15 bg-gradient-to-t from-[#1B4332]/95 via-[#1B4332]/50 to-transparent p-4 md:p-6">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 text-[10px] uppercase font-mono font-bold tracking-wider bg-[#FB8500] text-white rounded">
                  July Monsoon Edition
                </span>
                <span className="px-2.5 py-0.5 text-[10px] uppercase font-mono font-bold tracking-wider bg-green-800 text-white rounded flex items-center gap-1">
                  <Droplets className="w-3.5 h-3.5 text-emerald-250" /> Hills & Ghats
                </span>
              </div>
              <p className="mt-1 text-green-50 text-xs md:text-sm font-light max-w-xl">
                7 Days Western Ghats run. Crossing coffee ridges, tea forests, and spectacular rain cascades.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleResetTrip}
                className="px-3 py-1.5 bg-white/10 hover:bg-red-900/40 transition text-green-105 hover:text-white rounded text-xs font-mono font-bold flex items-center gap-1.5 border border-white/20 cursor-pointer"
                title="Reset customizations to factory default itinerary"
              >
                <Trash2 className="w-3.5 h-3.5 text-[#FB8500]" /> Reset Base
              </button>
              <div className="px-3 py-1.5 bg-green-950/80 rounded-md border border-white/10 flex items-center gap-2">
                <span className="block text-[10px] font-mono text-green-300 uppercase">Spots:</span>
                <span className="font-mono text-white font-bold text-xs">{totalStopsCount} active</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
        
        {/* QUICK STATUS DASHBOARD ROW */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          
          {/* Budget Quick Widget */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-green-100 flex items-center justify-between">
            <div className="space-y-1 w-full mr-2">
              <span className="text-xs font-semibold text-[#1B4332]/70 uppercase tracking-wider block">Trip budget</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-[#FB8500] font-mono">₹{totalSpent.toLocaleString()}</span>
                <span className="text-xs text-slate-450">of ₹{maxBudget.toLocaleString()}</span>
              </div>
              <div className="w-full bg-[#F4F7F2] h-1.5 rounded-full mt-2 overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${spendPercentage > 90 ? 'bg-red-500' : spendPercentage > 75 ? 'bg-[#FB8500]' : 'bg-[#1B4332]'}`}
                  style={{ width: `${spendPercentage}%` }}
                />
              </div>
            </div>
            <div className={`p-3 rounded-lg ${totalSpent > maxBudget ? 'bg-red-50 text-red-500' : 'bg-green-50 text-[#1B4332]'}`}>
              <DollarSign className="w-6 h-6" />
            </div>
          </div>

          {/* Active Loop State Widget */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-green-100 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-[#1B4332]/70 uppercase tracking-wider block">Active Selection</span>
              <span className="text-2xl font-black text-[#1B4332] block">Day {activeDay} of 7</span>
              <span className="inline-block text-xs font-bold text-[#FB8500] font-mono leading-none bg-orange-50 border border-orange-100 rounded-md px-1.5 py-0.5 mt-0.5">{getDayDate(activeDay)}</span>
              <p className="text-xs text-[#1B4332]/85 truncate max-w-[180px] mt-2 font-medium">
                {activeDayPlan?.title || 'Rest day'}
              </p>
            </div>
            <div className="p-3 bg-green-50 text-[#1B4332] rounded-lg">
              <Calendar className="w-6 h-6" />
            </div>
          </div>

          {/* Monsoons Shield Warning Indicator */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-green-100 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-[#1B4332]/70 uppercase tracking-wider block">Monsoon Warning Level</span>
              <span className="text-xl font-bold text-[#FB8500] flex items-center gap-1.5 mt-1">
                <ShieldAlert className="w-5 h-5 text-[#FB8500]" /> Safety Advised
              </span>
              <p className="text-[11px] text-[#1B4332]/70 leading-tight mt-2">
                Check active rainfall indices in the Ghat sectors.
              </p>
            </div>
            <div className="p-3 bg-orange-50 text-[#FB8500] rounded-lg">
              <Droplets className="w-6 h-6" />
            </div>
          </div>

          {/* Packing Progress Widget */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-green-100 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-[#1B4332]/70 uppercase tracking-wider block">Bag Checklist</span>
              <span className="text-2xl font-black text-[#1B4332] font-mono">
                {packingList.filter(p => p.packed).length}/{packingList.length}
              </span>
              <p className="text-xs text-[#1B4332]/70 mt-2">
                {packingList.filter(p => !p.packed).length} items remaining to pack
              </p>
            </div>
            <div className="p-3 bg-green-50 text-[#1B4332] rounded-lg">
              <Backpack className="w-6 h-6" />
            </div>
          </div>

        </section>

        {/* ROADMAP GRAPH & ITINERARY GRID SPLIT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT PANEL: CLEAR ROAD MAP VIEW (5 cols) */}
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl shadow-sm border border-green-105" id="road-map-card">
            <div className="flex items-center justify-between border-b border-green-50 pb-4 mb-4">
              <div>
                <h2 className="font-extrabold text-[#1B4332] text-lg flex items-center gap-2 underline decoration-[#FB8500] decoration-4 underline-offset-4 font-display">
                  <Map className="w-5 h-5 text-[#1B4332]" /> Clear Road Map
                </h2>
                <p className="text-xs text-[#1B4332]/60 mt-2 font-medium">Click any region node to jump to that day's itinerary.</p>
              </div>
              <span className="px-2.5 py-1 text-[10px] font-mono text-white bg-[#1B4332] rounded border border-green-200 uppercase font-bold tracking-wide shadow-2xs">
                Ghat Highway Code
              </span>
            </div>

            {/* SVG Interactive Canvas */}
            <div className="relative w-full aspect-[4/5] bg-emerald-950/5 rounded-xl p-4 overflow-hidden border border-slate-100 flex items-center justify-center">
              
              {/* Backing visual compass rose */}
              <div className="absolute top-4 right-4 text-emerald-800/10 pointer-events-none select-none">
                <Compass className="w-20 h-20 animate-spin-slow" />
              </div>

              {/* Waterway / Ocean aesthetics */}
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-sky-200/20 blur-2xl rounded-full" />
              <div className="absolute bottom-6 right-6 text-[10px] uppercase font-mono font-bold text-sky-800/20 pointer-events-none tracking-widest">
                Indian Ocean / Bay of Bengal
              </div>

              {/* Grid calibration ticks for developer context */}
              <div className="absolute inset-0 grid grid-cols-10 grid-rows-10 pointer-events-none opacity-[0.03]">
                {Array.from({ length: 11 }).map((_, i) => (
                  <div key={'gh' + i} className="border-t border-emerald-900 w-full" style={{ gridRowStart: i + 1 }} />
                ))}
                {Array.from({ length: 11 }).map((_, i) => (
                  <div key={'gv' + i} className="border-l border-emerald-900 h-full" style={{ gridColumnStart: i + 1 }} />
                ))}
              </div>

              <svg 
                viewBox="0 0 100 100" 
                className="w-full h-full drop-shadow-md select-none transform hover:scale-[1.01] transition-transform duration-300"
                id="interactive-map-svg"
              >
                <defs>
                  <linearGradient id="roadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#059669" />
                    <stop offset="40%" stopColor="#f97316" />
                    <stop offset="80%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#eab308" />
                  </linearGradient>
                  
                  {/* Glowing glow effect */}
                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="1.5" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* State outline markers (Hypothetical boundaries dotted) */}
                <path d="M 5,30 Q 30,35 48,28 T 95,33" fill="none" stroke="#047857" strokeOpacity="0.08" strokeWidth="0.8" strokeDasharray="1 1" />
                <path d="M 5,60 Q 40,65 52,56 T 95,68" fill="none" stroke="#047857" strokeOpacity="0.08" strokeWidth="0.8" strokeDasharray="1 1" />
                <text x="75" y="27" fill="#047857" fillOpacity="0.25" fontSize="3" className="font-mono uppercase font-bold tracking-widest">TS / AP</text>
                <text x="80" y="52" fill="#047857" fillOpacity="0.25" fontSize="3" className="font-mono uppercase font-bold tracking-widest">KA</text>
                <text x="82" y="75" fill="#f97316" fillOpacity="0.25" fontSize="3" className="font-mono uppercase font-bold tracking-widest">TN</text>
                <text x="85" y="96" fill="#059669" fillOpacity="0.25" fontSize="3" className="font-mono uppercase font-bold tracking-widest">KL</text>

                {/* Road Connector Loop Path */}
                <path
                  d="M 26,15 
                     Q 22,25 20,36 
                     C 16,40 14,42 13,44 
                     Q 11,48 12,53 
                     Q 14,58 19,62 
                     T 25,66 
                     Q 29,67 33,65 
                     C 35,71 33,74 34,77 
                     Q 40,79 45,75 
                     Q 51,79 56,83 
                     C 62,84 65,85 67,86 
                     C 69,82 71,83 73,84 
                     L 80,89 
                     Q 75,92 70,94 
                     Q 63,95 58,92 
                     Q 52,78 45,59 
                     T 40,48 
                     Q 44,40 48,32 
                     C 38,26 31,21 26,15 Z"
                  fill="none"
                  stroke="url(#roadGrad)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-pulse duration-2000"
                />

                {/* Visual indicator lines for stops of current active day */}
                <g>
                  {roadmapPoints.map((pt, i) => {
                    const isAssociatedWithActive = pt.day === activeDay;
                    if (!isAssociatedWithActive || i === 0) return null;
                    const prevPt = roadmapPoints[i - 1];
                    return (
                      <line 
                        key={'activeLine-' + i}
                        x1={prevPt.x}
                        y1={prevPt.y}
                        x2={pt.x}
                        y2={pt.y}
                        stroke="#f97316"
                        strokeWidth="1.2"
                        strokeDasharray="1.5 1"
                        className="animate-pulse"
                      />
                    );
                  })}
                </g>

                {/* Map Nodes representing cities / stop highlights */}
                {roadmapPoints.map((pt) => {
                  const isActiveDay = pt.day === activeDay;
                  
                  return (
                    <g 
                      key={pt.id} 
                      onClick={() => setActiveDay(pt.day)}
                      className="cursor-pointer group"
                    >
                      {/* Interactive hover circle halo */}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="3.5"
                        fill="transparent"
                        className="hover:fill-emerald-500/15 transition-all"
                      />

                      {/* Concentric node rings */}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isActiveDay ? "2" : "1.4"}
                        fill={isActiveDay ? "#f97316" : "#047857"}
                        stroke={isActiveDay ? "#fff" : "rgba(255,255,255,0.8)"}
                        strokeWidth={isActiveDay ? "0.6" : "0.3"}
                        filter={isActiveDay ? "url(#glow)" : undefined}
                        className="transition-all duration-300 group-hover:scale-125"
                      />

                      {/* Small text tags for major nodes */}
                      {(pt.id === 'start_hyd' || pt.id === 'chikka' || pt.id === 'ooty' || pt.id === 'mysuru' || pt.id === 'guruvayur' || pt.id === 'kodaikanal' || pt.id === 'athirappilly') && (
                        <text
                          x={pt.x}
                          y={pt.y - (isActiveDay ? 3.5 : 2.5)}
                          textAnchor="middle"
                          fontSize="2.4"
                          className={`font-mono font-medium tracking-tight pointer-events-none select-none transition-all ${isActiveDay ? 'fill-orange-600 font-extrabold scale-105' : 'fill-slate-600 opacity-80'}`}
                        >
                          {pt.name}
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Dynamic Vehicle Cruiser representation */}
                {(() => {
                  // Find coordinates for active stop's representation or active activeDay reference points
                  const pointsForActiveDay = getRoadmapPointsForDay(activeDay);
                  const activeStopMatch = pointsForActiveDay.find(p => p.name.toLowerCase().includes(activeStopData?.name.toLowerCase() || '')) || pointsForActiveDay[0];
                  
                  if (!activeStopMatch) return null;
                  return (
                    <g transform={`translate(${activeStopMatch.x}, ${activeStopMatch.y})`} className="pointer-events-none">
                      <circle r="4.2" fill="none" stroke="#f97316" strokeWidth="0.3" className="animate-ping" />
                      <circle r="2.8" fill="#f97316" fillOpacity="0.2" />
                      {/* Car vector placeholder */}
                      <path d="M-1.2,-0.5 L1.2,-0.5 L1,0.5 L-1,0.5 Z" fill="#ea580c" />
                    </g>
                  );
                })()}

              </svg>

              {/* Map Legend */}
              <div className="absolute bottom-2 left-2 bg-slate-900/95 border border-slate-700 px-2.5 py-2 rounded-lg text-white text-[10px] space-y-1.5 font-mono select-none">
                <p className="font-bold text-orange-400 uppercase text-[9px] tracking-wider border-b border-slate-700 pb-1">Legend Code</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 block" />
                  <span>Road Route (2,100km+)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-orange-500 block animate-pulse" />
                  <span>Selected Active Area</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-0.5 h-3 bg-dashed border-l border-slate-500 block" />
                  <span>State Boundaries (TS/KA/KL/TN)</span>
                </div>
              </div>
            </div>

            {/* ROADMAP NODES TIMELINE CARDS */}
            <div className="mt-6 space-y-2 max-h-56 overflow-y-auto pr-1">
              <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase block mb-2">Sequential Stop Overview</span>
              {roadmapPoints.map((pt, idx) => {
                const isActive = pt.day === activeDay;
                return (
                  <div 
                    key={'timenode-' + idx}
                    onClick={() => setActiveDay(pt.day)}
                    className={`flex items-center justify-between p-2.5 rounded-lg border text-xs cursor-pointer transition ${isActive ? 'bg-orange-50/70 border-orange-300 text-slate-800 font-medium' : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600'}`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`w-5 h-5 flex items-center justify-center rounded-full text-[10px] font-bold font-mono ${isActive ? 'bg-orange-500 text-white' : 'bg-slate-200 text-slate-600'}`}>
                        {pt.day}
                      </span>
                      <div className="flex flex-col">
                        <span className="font-semibold">{pt.label}</span>
                        <span className="text-[9px] text-[#1B4332]/50 font-mono font-bold leading-tight mt-0.5">{getDayShortDate(pt.day)}</span>
                      </div>
                    </div>
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white text-slate-400 border border-slate-200">
                      {pt.tag}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT PANEL: CHOSEN DAY DETAILED PLAN & EXPANSIONS (7 cols) */}
          <div className="lg:col-span-7 space-y-6">

            {/* DAY TABS MENU */}
            <div className="bg-white p-2.5 rounded-2xl shadow-sm border border-green-100 flex flex-wrap gap-1 md:justify-between items-center" id="day-tabs-navigation">
              <div className="px-3 py-1 font-bold text-[#1B4332] text-xs tracking-wider uppercase font-mono">
                DAYS PLANNER:
              </div>
              <div className="flex flex-wrap gap-1 flex-1 justify-end">
                {Array.from({ length: 7 }).map((_, i) => {
                  const dNum = i + 1;
                  const isCurrent = dNum === activeDay;
                  return (
                    <button
                      key={'day-tab-' + dNum}
                      onClick={() => setActiveDay(dNum)}
                      className={`px-3 py-1.5 rounded-xl transition flex flex-col items-center gap-0.5 min-w-[56px] text-center ${isCurrent ? 'bg-[#1B4332] text-white border-2 border-[#FB8500] shadow-md' : 'bg-[#F4F7F2]/60 hover:bg-green-50 border border-green-50 text-[#1B4332]/85'}`}
                      id={`day-tab-btn-${dNum}`}
                    >
                      <span className="font-mono text-xs font-bold">D{dNum}</span>
                      <span className="text-[9px] font-bold font-mono tracking-tighter opacity-90 leading-none">
                        {getDayShortDate(dNum)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ACTIVE DAY ITINERARY CONTAINER */}
            <div className="bg-white rounded-2xl shadow-sm border border-green-100 overflow-hidden" id="day-itinerary-card">
              
              {/* Day heading visual card header */}
              <div className="relative h-44 bg-slate-900 flex items-end">
                <img
                  src={activeDayPlan?.bannerImage || "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?auto=format&fit=crop&q=80&w=600"}
                  alt={activeDayPlan?.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-45 mix-blend-overlay"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/10 to-transparent" />
                <div className="relative p-6 z-10 w-full">
                  <div className="flex items-center gap-1.5 text-xs font-mono font-semibold uppercase text-[#FB8500] mb-1 justify-between flex-wrap">
                    <span className="flex items-center gap-1.5"><Compass className="w-3.5 h-3.5" /> Day {activeDay} Route Corridor</span>
                    <span className="px-2.5 py-0.5 bg-[#FB8500]/20 text-[#FB8500] rounded-md font-extrabold tracking-normal text-[10px]">{getDayDate(activeDay)}</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-black text-white tracking-tight font-display">
                    {activeDayPlan?.title}
                  </h3>
                  <p className="text-slate-300 text-xs md:text-sm font-light mt-1 mb-2">
                    {activeDayPlan?.routeSummary}
                  </p>
                </div>
              </div>

              {/* Day Warnings / General Precautions Banner */}
              {activeDayPlan?.generalPrecautions && activeDayPlan.generalPrecautions.length > 0 && (
                <div className="bg-orange-50/70 border-y border-orange-200/50 p-4 shrink-0 flex gap-3 text-[#1B4332]">
                  <AlertTriangle className="w-5 h-5 text-[#FB8500] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-[#FB8500] uppercase tracking-widest font-mono">
                      DAY {activeDay} ESSENTIAL PRECAUTIONS
                    </h4>
                    <ul className="list-disc pl-4 mt-1 text-xs text-[#1B4332]/80 gap-1 flex flex-col font-light">
                      {activeDayPlan.generalPrecautions.map((prec, pIdx) => (
                        <li key={pIdx}>{prec}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* STOPOVER TIMELINES */}
              <div className="p-6 space-y-6">
                <div className="flex justify-between items-center pb-2 border-b border-green-50">
                  <h4 className="font-extrabold text-[#1B4332] text-sm tracking-wide uppercase font-display underline decoration-[#FB8500] decoration-2 underline-offset-4">
                    Planned Stopovers & Hikes ({activeDayPlan?.stops.length || 0})
                  </h4>
                  <span className="text-[10px] font-mono text-[#1B4332]/65">July Rains Active Speed limits</span>
                </div>

                {activeDayPlan?.stops.length === 0 ? (
                  <div className="text-center py-10 px-4 bg-[#F4F7F2]/50 rounded-xl border border-dashed border-green-100 text-[#1B4332]/40">
                    <AlertCircle className="w-8 h-8 text-[#1B4332]/30 mx-auto mb-2" />
                    <p className="text-sm">No active stopovers planned. Add suggested scenic spots below!</p>
                  </div>
                ) : (
                  <div className="space-y-6 relative before:absolute before:left-3.5 before:top-4 before:bottom-4 before:w-0.5 before:bg-green-100 pb-2">
                    {activeDayPlan.stops.map((stop, sIdx) => {
                      const isActiveStopShow = activeStop === stop.id;
                      const isEditingPrice = editingStopId === stop.id;

                      return (
                        <div 
                          key={stop.id} 
                          className={`relative pl-10 space-y-3 transition duration-200 ${isActiveStopShow ? 'opacity-100 scale-100' : 'opacity-90 hover:opacity-100'}`}
                        >
                          {/* Dot item tag */}
                          <div 
                            onClick={() => setActiveStop(stop.id)}
                            className={`absolute left-0 w-8 h-8 rounded-full border-2 flex items-center justify-center font-mono text-xs font-bold cursor-pointer transition-all z-10 ${isActiveStopShow ? 'bg-[#FB8500] text-white border-[#FB8500] ring-4 ring-[#FB8500]/15 scale-110 shadow-sm' : 'bg-[#F4F7F2] text-[#1B4332] border-green-200 hover:bg-green-50'}`}
                          >
                            {sIdx + 1}
                          </div>

                          {/* Stop Header */}
                          <div className="flex flex-col md:flex-row md:items-start justify-between gap-2">
                            <div className="cursor-pointer" onClick={() => setActiveStop(stop.id)} id={`stop-hdr-${stop.id}`}>
                              <h5 className="font-bold text-[#1B4332] hover:text-[#FB8500] transition text-sm md:text-base flex items-center gap-1.5 flex-wrap">
                                {stop.name}
                                {stop.isSuggested && (
                                  <span className="bg-green-50 text-green-800 text-[10px] font-bold font-mono px-2 py-0.5 rounded border border-green-200">
                                    Added Gem
                                  </span>
                                )}
                              </h5>
                              <div className="flex items-center gap-3 text-xs text-[#1B4332]/65 font-light mt-1 flex-wrap font-sans">
                                {stop.distance && (
                                  <span className="flex items-center gap-1 font-mono">
                                    <Car className="w-3.5 h-3.5 text-[#1B4332]/50" /> {stop.distance} ({stop.duration})
                                  </span>
                                )}
                                <span className="w-1.5 h-1.5 rounded-full bg-green-200" />
                                <span className="font-mono text-[#FB8500] bg-orange-50 px-1.5 py-0.5 rounded font-bold border border-orange-100">
                                  Price: {isEditingPrice ? '' : `₹${stop.expectedPrice}`}
                                </span>
                              </div>
                            </div>

                            {/* Editing and Deleting actions row */}
                            <div className="flex items-center gap-1 bg-[#F4F7F2] p-1 rounded-lg border border-green-100 w-fit self-end">
                              <button
                                onClick={() => handleStartEditingPrice(stop.id, stop.expectedPrice)}
                                className="px-2 py-1 text-[10px] bg-white hover:bg-green-50 text-[#1B4332] border border-green-100 rounded text-xs transition font-mono flex items-center gap-1"
                                title="Edit estimated cost for this place"
                              >
                                Edit Fee
                              </button>
                              <button
                                onClick={() => handleRemoveStopover(activeDay, stop.id, stop.expectedPrice)}
                                className="p-1 cursor-pointer bg-white hover:bg-red-50 text-red-500 rounded border border-slate-200"
                                title="Remove stopover from scheduled plan"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          {/* Interactive Price Form inside Stopover */}
                          {isEditingPrice && (
                            <div className="bg-[#F4F7F2] p-3 rounded-lg border border-green-150 max-w-sm flex items-center gap-2">
                              <div className="relative flex-1">
                                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 font-mono text-xs text-[#1B4332]/50">₹</span>
                                <input
                                  type="number"
                                  value={editingPriceVal}
                                  onChange={(e) => setEditingPriceVal(e.target.value)}
                                  className="w-full pl-6 pr-2 py-1.5 bg-white border border-green-100 rounded text-xs font-mono focus:border-green-600 focus:outline-[#1B4332]"
                                  placeholder="Estimated Cost"
                                />
                              </div>
                              <button
                                onClick={() => handleSavePriceEdit(activeDay, stop.id)}
                                className="px-3 py-1.5 bg-[#1B4332] hover:bg-[#2D5A27] text-white rounded text-xs font-mono font-bold cursor-pointer"
                              >
                                Save
                              </button>
                              <button
                                onClick={() => setEditingStopId(null)}
                                className="px-2 py-1.5 bg-[#F4F7F2] border border-green-100 text-[#1B4332] hover:bg-green-100 rounded text-xs font-mono cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          )}

                          {/* STOP DETAILS ACCORDION - Auto Expanded if selected */}
                          {isActiveStopShow && (
                            <div className="bg-[#F4F7F2]/40 rounded-xl p-4 border border-green-100/60 space-y-4 animate-fadeIn transition-all">
                              
                              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                                <div className="md:col-span-4 rounded-lg overflow-hidden h-28 relative bg-green-50">
                                  <img
                                    src={stop.image}
                                    alt={stop.name}
                                    className="w-full h-full object-cover"
                                    referrerPolicy="no-referrer"
                                  />
                                  <div className="absolute top-2 left-2 px-2 py-0.5 bg-[#1B4332]/95 text-[10px] font-mono text-white rounded">
                                    Stop #{sIdx+1}
                                  </div>
                                </div>
                                <div className="md:col-span-8 flex flex-col justify-between">
                                  <p className="text-xs text-[#1B4332]/85 leading-relaxed font-light">
                                    {stop.description}
                                  </p>
                                  
                                  {/* Tags list */}
                                  <div className="flex flex-wrap gap-1.5 mt-2">
                                    {stop.tags.map((tg, tgIdx) => (
                                      <span key={tgIdx} className="px-2 py-0.5 text-[9px] font-mono uppercase bg-green-50 border border-green-100 text-[#1B4332] rounded">
                                        {tg}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </div>

                              {/* Stop level physical local precautions / warnings */}
                              {stop.precautions && stop.precautions.length > 0 && (
                                <div className="p-3 bg-orange-50/70 border-l-4 border-[#FB8500] rounded text-xs text-[#1B4332] space-y-1">
                                  <div className="font-bold font-mono text-[10px] text-[#FB8500] uppercase tracking-wider flex items-center gap-1">
                                    <ShieldAlert className="w-3.5 h-3.5 text-[#FB8500]" /> Specific Precautions / Rules:
                                  </div>
                                  <ul className="list-disc pl-4 space-y-0.5 font-light text-[#1B4332]/85">
                                    {stop.precautions.map((prec, pIdx) => (
                                      <li key={pIdx}>{prec}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                              {/* Integrated group booking advisor for stop */}
                              {stop.bookingNeeded && (
                                <div className="p-3.5 bg-[#F4F7F2]/80 border border-green-200/80 rounded-xl text-xs text-[#1B4332] space-y-2 shadow-2xs">
                                  <div className="flex items-center justify-between gap-1 flex-wrap">
                                    <span className="font-extrabold font-mono text-[10px] text-[#FB8500] uppercase tracking-wider flex items-center gap-1">
                                      <CheckSquare className="w-3.5 h-3.5 text-[#FB8500]" /> Early Booking Required
                                    </span>
                                    <span className="px-2 py-0.5 bg-[#1B4332] text-white font-mono text-[9px] font-bold rounded">
                                      ⏱️ {stop.bookingWindow}
                                    </span>
                                  </div>
                                  <p className="font-light text-[#1B4332]/85 leading-relaxed">
                                    {stop.bookingReason}
                                  </p>
                                  <div className="flex flex-wrap items-center justify-between pt-2 border-t border-green-100 gap-2 text-[11px] font-semibold bg-white p-2 rounded-lg">
                                    <span className="font-mono text-[#1B4332]/70">
                                      {stop.bookingFeeType === 'Fixed/Vehicle' ? 'Flat rate' : `Rate / Member: ₹${stop.bookingFeePerMember}`}
                                    </span>
                                    <span className="font-mono text-[#1B4332]">
                                      Total for <strong className="text-[#FB8500]">{numMembers} members</strong>: <strong className="text-sm text-[#1B4332] font-mono">₹{calculateGroupBookingCost(stop, numMembers).toLocaleString()}</strong>
                                    </span>
                                  </div>
                                </div>
                              )}

                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* RECOMMENDED PLACES PREVENT MISSING / SUGGESTIONS FOR DAY */}
              <div className="border-t border-green-100 bg-[#F4F7F2]/45 p-6 space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <div>
                    <h4 className="font-extrabold text-[#1B4332] text-sm tracking-wide uppercase font-display flex items-center gap-1.5 underline decoration-[#FB8500] decoration-2 underline-offset-4">
                      <Sparkles className="w-4 h-4 text-[#FB8500] animate-bounce" /> Missed something? Unexplored Gems nearby
                    </h4>
                    <p className="text-[#1B4332]/60 text-xs font-light mt-2.5">
                      The famous locations left out near Day {activeDay} hubs. Tap to include in your trip list!
                    </p>
                  </div>
                  <span className="text-[10px] font-mono bg-orange-100 text-orange-850 px-2.5 py-1 rounded border border-orange-200 shadow-2xs">
                    Expected Price & Guides Included
                  </span>
                </div>

                {(!SUGGESTED_MISSED_PLACES[activeDay] || SUGGESTED_MISSED_PLACES[activeDay].length === 0) ? (
                   <div className="text-center py-4 bg-[#F4F7F2]/40 rounded-xl text-[#1B4332]/50 text-xs font-mono border border-dashed border-green-100">
                     No supplementary recommendations for Day {activeDay}. Enjoy the planned traverse!
                   </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {SUGGESTED_MISSED_PLACES[activeDay].map((place) => {
                      // Check if already exist in standard stop lists
                      const isAdded = activeDayPlan?.stops.some(s => s.id === place.id);

                      return (
                        <div 
                          key={place.id}
                          className={`bg-white border rounded-2xl overflow-hidden p-3.5 flex flex-col justify-between gap-3 text-xs transition hover:shadow-sm ${isAdded ? 'border-green-300 bg-green-50/20' : 'border-green-100'}`}
                        >
                          <div className="space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <h5 className="font-bold text-[#1B4332] leading-tight">
                                {place.name}
                              </h5>
                              <span className="font-mono text-[#FB8500] font-bold bg-orange-50 px-1.5 py-0.5 rounded text-[10px] border border-orange-100">
                                ₹{place.expectedPrice}
                              </span>
                            </div>
                            <p className="text-[11px] text-[#1B4332]/80 leading-relaxed font-light line-clamp-2">
                              {place.description}
                            </p>
                            
                            {/* Warnings tooltip inside gem */}
                            <div className="text-[10px] text-[#1B4332] bg-orange-50/80 p-2 rounded leading-tight flex gap-1 items-start border border-orange-100/50">
                              <Info className="w-3 h-3 text-[#FB8500] shrink-0 mt-0.5" />
                              <span><strong>Alert:</strong> {place.precautions[0]}</span>
                            </div>
                          </div>

                          <button
                            disabled={isAdded}
                            onClick={() => handleAddSuggestedPlace(activeDay, place)}
                            className={`w-full py-2 rounded-xl font-mono font-bold text-xs transition cursor-pointer flex items-center justify-center gap-1 ${isAdded ? 'bg-green-100/60 text-[#1B4332] border border-green-250 font-semibold' : 'bg-[#1B4332] hover:bg-[#2D5A27] text-white shadow-xs'}`}
                          >
                            {isAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-green-750" /> Added to Itinerary
                              </>
                            ) : (
                              <>
                                <PlusCircle className="w-3.5 h-3.5" /> Include on Day {activeDay}
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>

        {/* TRAVELERS GROUP CO-ORDINATION & EARLY BOOKINGS SCHEDULE */}
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-green-100 mt-12 space-y-6" id="group-coordination-card">
          <div className="border-b border-green-50 pb-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            <div>
              <h2 className="font-extrabold text-[#1B4332] text-xl flex items-center gap-2.5 underline decoration-[#FB8500] decoration-4 underline-offset-4 font-display">
                <Users className="w-5.5 h-5.5 text-white bg-[#FB8500] p-1 rounded-lg shadow-xs" />
                Group Coordinator & Monsoon Booking Assistant
              </h2>
              <p className="text-xs text-[#1B4332]/60 mt-1.5 font-medium">
                Ensure entry passes, forest permits, special darshans, and transport rentals are fully secured for your team.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Trip Start Date Configurer */}
              <div className="bg-[#F4F7F2] p-2.5 rounded-xl border border-green-105 flex items-center justify-between gap-3 shrink-0 font-sans">
                <span className="text-xs font-mono font-bold text-[#1B4332]/70 uppercase tracking-wider block">
                  Trip Start Date:
                </span>
                <input
                  type="date"
                  value={tripStartDate}
                  onChange={(e) => {
                    if (e.target.value) {
                      setTripStartDate(e.target.value);
                    }
                  }}
                  className="px-2.5 py-1 bg-white border border-green-200 text-[#1B4332] text-xs font-medium font-mono rounded-lg outline-hidden focus:border-[#FB8500] focus:ring-1 focus:ring-[#FB8500]"
                />
              </div>

              {/* Crew Member Stepper Counter */}
              <div className="bg-[#F4F7F2] p-2.5 rounded-xl border border-green-105 flex items-center justify-between gap-4 shrink-0 font-sans">
                <span className="text-xs font-mono font-bold text-[#1B4332]/70 uppercase tracking-wider block">
                  Travelers Group Size:
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (groupMembers.length > 1) {
                        setGroupMembers(prev => prev.slice(0, prev.length - 1));
                      }
                    }}
                    className="w-8 h-8 rounded-lg bg-white border border-green-200 text-[#1B4332] hover:bg-green-50 font-bold flex items-center justify-center transition shadow-2xs text-sm"
                    title="Decrease members count"
                  >
                    -
                  </button>
                  <div className="bg-[#1B4332] px-3.5 py-1 rounded-lg text-white font-mono font-black text-sm select-none shadow-xs">
                    {numMembers} Members
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setGroupMembers(prev => {
                        const nextNum = prev.length + 1;
                        const defaultNames = ["Sriram (You)", "Alex", "Babu", "Chitra", "Divya", "Eshwar", "Farhan", "Gita", "Hari", "Indu", "Janaki"];
                        const fallback = defaultNames[prev.length] || `Member ${nextNum}`;
                        return [...prev, fallback];
                      });
                    }}
                    className="w-8 h-8 rounded-lg bg-white border border-green-200 text-[#1B4332] hover:bg-green-50 font-bold flex items-center justify-center transition shadow-2xs text-sm"
                    title="Increase members count"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Group Members Editable Names Panel */}
          <div className="bg-[#F4F7F2]/40 p-4 rounded-xl border border-green-100/60 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h4 className="font-bold text-xs text-[#1B4332]/85 uppercase tracking-wider flex items-center gap-2">
                <Users className="w-4 h-4 text-[#FB8500]" /> Customize Group Member Names & Crew List
              </h4>
              <span className="text-[10px] font-mono text-[#1B4332]/50 italic text-right">
                ℹ️ Edit fields directly to rename. Click '×' to prune.
              </span>
            </div>
            
            <div className="flex flex-wrap gap-2.5">
              {groupMembers.map((member, idx) => (
                <div key={idx} className="flex items-center gap-2 bg-white hover:border-[#FB8500]/50 border border-green-150 rounded-lg px-2.5 py-1.5 shadow-2xs text-xs transition duration-150">
                  <span className="text-[10px] text-[#FB8500] font-mono font-bold select-none">{idx + 1}</span>
                  <input
                    type="text"
                    value={member}
                    onChange={(e) => handleUpdateMemberName(member, e.target.value)}
                    className="w-24 bg-transparent outline-hidden font-bold text-[#1B4332] focus:text-[#1B4332] rounded px-0.5 focus:bg-slate-50 border-0 p-0"
                    placeholder="Guest traveler"
                  />
                  {groupMembers.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveMember(member)}
                      className="text-slate-400 hover:text-red-500 font-bold px-0.5 text-xs transition cursor-pointer select-none"
                      title={`Remove ${member}`}
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}

              {/* Inline quick append member form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const target = e.currentTarget.elements.namedItem('new_member_name') as HTMLInputElement;
                  if (target && target.value.trim()) {
                    handleAddNewMember(target.value.trim());
                    target.value = '';
                  }
                }}
                className="flex items-center gap-1.5"
              >
                <input
                  type="text"
                  name="new_member_name"
                  placeholder="+ Add Custom Crew Name"
                  className="w-36 bg-white border border-green-250 border-dashed rounded-lg px-3 py-1.5 text-xs text-[#1B4332] outline-hidden focus:border-green-400 focus:border-dashed placeholder-[#1B4332]/55 font-semibold"
                />
                <button
                  type="submit"
                  className="px-2.5 py-1.5 bg-[#1B4332] hover:bg-[#2D5A27] text-white rounded-lg text-xs font-bold transition shadow-2xs"
                  title="Add direct crew member"
                >
                  +
                </button>
              </form>
            </div>
          </div>

          {/* Grid Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-sans">
            
            {/* Left Box (8 cols): Early Booking list of stops */}
            <div className="lg:col-span-8 space-y-4">
              <h4 className="font-bold text-sm text-[#1B4332]/80 uppercase tracking-widest flex items-center gap-1.5 border-b border-green-50 pb-2">
                <CheckSquare className="w-4 h-4 text-[#FB8500]" /> Admission Targets & Pre-booking Checklist
              </h4>

              <div className="grid grid-cols-1 gap-4">
                {(() => {
                  const bookingStops: { stop: Stopover; dayNum: number }[] = [];
                  dayPlans.forEach(plan => {
                    plan.stops.forEach(stop => {
                      if (stop.bookingNeeded) {
                        bookingStops.push({ stop, dayNum: plan.dayNumber });
                      }
                    });
                  });

                  if (bookingStops.length === 0) {
                    return (
                      <div className="text-center p-8 bg-[#F4F7F2]/50 rounded-xl border border-dashed border-green-200">
                        <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
                        <p className="text-sm font-medium">All active stops are spot admission. No early bookings are pending!</p>
                      </div>
                    );
                  }

                  return bookingStops.map(({ stop, dayNum }) => {
                    const groupCost = calculateGroupBookingCost(stop, numMembers);
                    const ledgerId = `booking_fee_${stop.id}`;
                    const isSynced = budgetItems.some(item => item.id === ledgerId);
                    const activeSyncedItem = budgetItems.find(item => item.id === ledgerId);
                    const isOutofDate = activeSyncedItem && activeSyncedItem.amount !== groupCost;

                    return (
                      <div 
                        key={stop.id} 
                        className={`p-4 bg-white border rounded-xl transition-all duration-200 shadow-3xs flex flex-col sm:flex-row justify-between gap-4 ${isSynced ? 'border-emerald-300 bg-emerald-50/5' : 'border-green-105 hover:border-green-200'}`}
                      >
                        <div className="space-y-2 flex-grow pr-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="bg-[#1B4332] text-white text-[10px] uppercase font-mono font-extrabold px-1.5 py-0.5 rounded">
                              Day {dayNum}
                            </span>
                            <span className="border border-orange-250 bg-orange-50 text-[#FB8500] text-[9px] uppercase font-mono font-bold px-1.5 py-0.5 rounded">
                              ⏱️ Apply {stop.bookingWindow || 'early'}
                            </span>
                            {isSynced && (
                              <span className="bg-emerald-50 text-emerald-800 border border-emerald-250 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded flex items-center gap-1">
                                <Check className="w-3 h-3 text-emerald-700" /> Synced
                              </span>
                            )}
                          </div>

                          <h5 className="font-extrabold text-[#1B4332] text-sm md:text-md leading-tight">
                            {stop.name}
                          </h5>
                          
                          <p className="text-xs text-[#1B4332]/75 leading-relaxed font-light">
                            {stop.bookingReason}
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-green-50 text-xs">
                            <div className="font-mono text-[#1B4332]/70 leading-tight">
                              <span className="block font-sans text-[10px] text-slate-400 capitalize">Cost basis</span>
                              {stop.bookingFeeType === 'Fixed/Vehicle' 
                                ? `₹${stop.bookingFeePerMember?.toLocaleString()} per Jeep (max 6 capacity)` 
                                : `₹${stop.bookingFeePerMember} per traveler ticket`}
                            </div>
                            <div className="font-mono text-right sm:text-left">
                              <span className="block font-sans text-[10px] text-slate-400 capitalize">Total group fee ({numMembers} crew)</span>
                              <strong className="text-sm text-[#FB8500]">₹{groupCost.toLocaleString()}</strong>
                            </div>
                          </div>
                        </div>

                        {/* Booking cost action syncing to ledger */}
                        <div className="flex sm:flex-col items-stretch justify-center gap-2 shrink-0 sm:w-44 border-t sm:border-t-0 sm:border-l border-green-50 pt-3 sm:pt-0 sm:pl-4">
                          {isSynced ? (
                            <>
                              {isOutofDate ? (
                                <button
                                  type="button"
                                  onClick={() => handleSyncBookingToBudget(stop)}
                                  className="w-full py-1.5 px-3 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-xs font-mono font-bold cursor-pointer transition shadow-2xs"
                                  title="Group size updated! Re-sync calculations to budget live"
                                >
                                  🔄 Re-sync (₹{groupCost})
                                </button>
                              ) : (
                                <div className="text-center py-1 px-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg text-[10px] font-mono font-bold">
                                  ✓ In Budget Ledger
                                </div>
                              )}
                              <button
                                type="button"
                                onClick={() => handleUnsyncBookingFromBudget(stop.id)}
                                className="w-full py-1.5 px-3 bg-[#F4F7F2] hover:bg-red-50 text-red-500 hover:border-red-200 border border-green-150 rounded-lg text-xs font-mono font-medium cursor-pointer transition"
                              >
                                Unsync Ledger
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleSyncBookingToBudget(stop)}
                              className="w-full py-2 px-3 bg-[#1B4332] hover:bg-[#2D5A27] text-white rounded-lg text-xs font-mono font-bold cursor-pointer transition shadow-xs flex items-center justify-center gap-1.5"
                            >
                              Add to Budget Log
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  });
                })()}
              </div>
            </div>

            {/* Right Box (4 cols): Group Admissions Summary & Core Rules Checklist */}
            <div className="lg:col-span-4 space-y-4">
              <h4 className="font-bold text-sm text-[#1B4332]/80 uppercase tracking-widest flex items-center gap-1.5 border-b border-green-50 pb-2">
                <Backpack className="w-4 h-4 text-[#FB8500]" /> Group Admissions Summary
              </h4>

              <div className="bg-[#F4F7F2] p-4 rounded-xl border border-green-105 space-y-4 shadow-3xs">
                <div>
                  <span className="text-[10px] font-mono uppercase text-[#1B4332]/60 block leading-tight">
                    Total Pre-Booking Admission Fees
                  </span>
                  {(() => {
                    let sumNeeded = 0;
                    dayPlans.forEach(plan => {
                      plan.stops.forEach(stop => {
                        if (stop.bookingNeeded) {
                          sumNeeded += calculateGroupBookingCost(stop, numMembers);
                        }
                      });
                    });

                    return (
                      <div className="flex items-baseline gap-1 mt-1">
                        <span className="text-3xl font-black font-display text-[#1B4332] font-mono">
                          ₹{sumNeeded.toLocaleString()}
                        </span>
                        <span className="text-xs text-[#1B4332]/70 font-mono">for {numMembers}</span>
                      </div>
                    );
                  })()}
                </div>

                <div className="p-3 bg-white rounded-lg border border-green-100 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-slate-450 uppercase leading-none block">Approx per member</span>
                    {(() => {
                      let sumNeeded = 0;
                      dayPlans.forEach(plan => {
                        plan.stops.forEach(stop => {
                          if (stop.bookingNeeded) {
                            sumNeeded += calculateGroupBookingCost(stop, numMembers);
                          }
                        });
                      });
                      const share = numMembers > 0 ? Math.round(sumNeeded / numMembers) : 0;
                      return (
                        <span className="text-base font-bold text-[#FB8500] font-mono block">
                          ₹{share.toLocaleString()}
                        </span>
                      );
                    })()}
                  </div>
                  <Users className="w-5 h-5 text-[#1B4332]/45" />
                </div>

                <div className="text-[10px] font-light text-[#1B4332]/75 leading-relaxed bg-[#F4F7F2] border-l-2 border-[#1B4332] pl-2.5">
                  Pro-tip: These admissions represent pre-booking and vehicle entry costs. Gas, lodging, food are managed separately in the live expense tracker below.
                </div>
              </div>

              {/* Group Travel Logistics Bulletin */}
              <div className="p-4 bg-amber-50/75 border border-amber-200 rounded-xl space-y-3 shadow-3xs">
                <h5 className="font-bold text-[#1B4332] text-xs uppercase tracking-wider flex items-center gap-1.5 text-amber-800">
                  <ShieldAlert className="w-4 h-4 text-[#FB8500]" /> Crew Travel Rules
                </h5>
                <ul className="text-xs space-y-2 text-[#1B4332]/90 leading-relaxed font-light list-inside list-disc">
                  <li>
                    <strong className="font-medium text-[#1B4332]">Suryanelli Jeeps:</strong> 4x4 jeeps strictly permit max 6 consumers. Since your crew is {numMembers}, you will need <strong className="text-[#FB8500]">{Math.ceil(numMembers / 6)} jeeps</strong>.
                  </li>
                  <li>
                    <strong className="font-medium text-[#1B4332]">Aadhaar/Passports:</strong> Permits for trekking around Netravati mountain is strictly capped. Have digital copy backups ready.
                  </li>
                  <li>
                    <strong className="font-medium text-[#1B4332]">Temple lines:</strong> Special Darshan bookings avoid massive queues for {numMembers} members in humid monsoon.
                  </li>
                </ul>
              </div>

            </div>

          </div>
        </section>

        {/* COMPREHENSIVE BUDGET TRACKING ENGINE & PACKING SPLIT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12 items-start">
          
          {/* BUDGET & EXPENSES MANAGER (7 cols) */}
          <div className="lg:col-span-7 bg-white p-6 rounded-2xl shadow-sm border border-green-100 space-y-6" id="budget-tracking-card">
            
            <div className="border-b border-green-50 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-extrabold text-[#1B4332] text-lg flex items-center gap-2 underline decoration-[#FB8500] decoration-4 underline-offset-4 font-display">
                  <DollarSign className="w-5 h-5 text-[#FB8500] bg-orange-50 p-0.5 rounded border border-orange-200" /> 
                  Budget & Expense Monitor 
                </h2>
                <p className="text-xs text-[#1B4332]/60 mt-2 font-medium">Control trip expenses dynamically. Check categories and configure fuel.</p>
              </div>

              {/* Slider for Maximum Limit */}
              <div className="bg-[#F4F7F2] px-3 py-2 rounded-xl border border-green-100 flex items-center gap-3">
                <div className="space-y-0.5">
                  <label htmlFor="max-budget-slider" className="block text-[10px] uppercase font-mono font-bold text-[#1B4332]/60 text-right">Max Limit Cap</label>
                  <span className="font-mono text-xs font-bold text-[#1B4332] block text-right">₹{maxBudget.toLocaleString()}</span>
                </div>
                <input
                  id="max-budget-slider"
                  type="range"
                  min="20000"
                  max="100000"
                  step="5000"
                  value={maxBudget}
                  onChange={(e) => setMaxBudget(Number(e.target.value))}
                  className="w-24 h-1.5 bg-green-100 rounded-lg appearance-none cursor-pointer accent-[#FB8500]"
                />
              </div>
            </div>

            {/* EXPENSE STATS BUBBLE GRAPH GRID */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {Object.entries(categoryTotals).map(([cat, amount]) => {
                const percentage = totalSpent > 0 ? (amount / totalSpent) * 100 : 0;
                let colorClass = 'text-[#1B4332] bg-[#F4F7F2] border-green-150';
                if (cat === 'Fuel') colorClass = 'text-[#FB8500] bg-orange-50 border-orange-200';
                if (cat === 'Stay') colorClass = 'text-[#1B4332] bg-green-50 border-green-250';
                if (cat === 'Tickets') colorClass = 'text-green-800 bg-emerald-50 border-emerald-250';
                if (cat === 'Food') colorClass = 'text-rose-700 bg-rose-50 border-rose-250';

                return (
                  <div key={cat} className={`p-3 rounded-xl border text-center space-y-1.5 ${colorClass} shadow-2xs`}>
                    <span className="block text-[10px] font-mono tracking-wider font-bold uppercase">{cat}</span>
                    <span className="block text-sm font-black font-mono">₹{amount.toLocaleString()}</span>
                    <span className="block text-[9px] font-mono text-[#1B4332]/50 uppercase">{percentage.toFixed(0)}% share</span>
                  </div>
                );
              })}
            </div>

            {/* PROGRESS SPENT VISUAL BAR */}
            <div className="bg-[#F4F7F2]/50 border border-green-100 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="space-y-1.5 flex-1">
                <div className="flex justify-between text-xs font-mono uppercase tracking-wide">
                  <span className="text-[#1B4332]/80">Trip Spend Burn Meter</span>
                  <span className={remainingBudget < 0 ? 'text-red-600 font-bold' : 'text-[#1B4332] font-bold'}>
                    {remainingBudget < 0 ? `Limit Exceeded by ₹${Math.abs(remainingBudget).toLocaleString()}` : `${spendPercentage.toFixed(1)}% burnt`}
                  </span>
                </div>
                <div className="w-full bg-green-100/50 h-3 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${remainingBudget < 0 ? 'bg-red-650' : spendPercentage > 85 ? 'bg-[#FB8500]' : 'bg-[#1B4332]'}`}
                    style={{ width: `${Math.min(spendPercentage, 100)}%` }}
                  />
                </div>
                <div className="flex justify-between text-[11px] text-[#1B4332]/65 font-light">
                  <span>Spent: ₹{totalSpent.toLocaleString()}</span>
                  <span>Max: ₹{maxBudget.toLocaleString()}</span>
                </div>
              </div>

              {/* OVERLIMIT ALERT BOX */}
              {remainingBudget < 0 && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-800 text-xs flex gap-2 items-start animate-pulse max-w-xs leading-relaxed shrink-0">
                  <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>Wallet Overdraft Warning:</strong> Please remove unneeded stopovers or downsize hotel specs!
                  </span>
                </div>
              )}
            </div>

            {/* SPLITWISE BALANCES & SETTLEMENT ENGINE */}
            {(() => {
              const balances = calculateSplitwiseBalances();
              const settlements = calculateSettlements(balances);
              const totalSettlementsCount = settlements.length;

              return (
                <div className="bg-white rounded-2xl border border-dashed border-emerald-300 p-5 mt-4 space-y-4 shadow-3xs">
                  <div className="border-b border-green-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-extrabold text-[#1B4332] text-sm md:text-md uppercase tracking-wider flex items-center gap-2">
                        <Coins className="w-5 h-5 text-emerald-600 bg-emerald-50 p-1 rounded" /> Splitwise Balanced Ledger & settlements
                      </h3>
                      <p className="text-xs text-[#1B4332]/60 mt-0.5 font-medium">
                        Dynamic crew debt-simplification ledger based on active expenses.
                      </p>
                    </div>
                    
                    {/* Dynamic Settle up quick status */}
                    <div className="flex items-center gap-1.5 self-start sm:self-auto">
                      <span className={`text-[10px] border px-2 py-0.5 font-mono font-bold uppercase rounded-md ${totalSettlementsCount === 0 ? 'bg-emerald-50 text-emerald-800 border-emerald-250' : 'bg-amber-50 text-amber-700 border-amber-250'}`}>
                        {totalSettlementsCount === 0 ? "🎉 Group is fully settled" : `${totalSettlementsCount} Transactions Left`}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    
                    {/* Balances list (5 cols) */}
                    <div className="lg:col-span-5 space-y-2.5">
                      <span className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase">Individual Net Balances</span>
                      
                      <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
                        {groupMembers.map(m => {
                          const bal = balances[m] || 0;
                          let balColor = 'bg-slate-50 text-slate-500 border-slate-200';
                          let symbol = '';
                          let desc = 'Settle up in progress';

                          if (bal > 0.05) {
                            balColor = 'bg-emerald-50 text-emerald-800 border-emerald-200';
                            symbol = '+';
                            desc = 'is owed';
                          } else if (bal < -0.05) {
                            balColor = 'bg-orange-55/2 bg-amber-955 text-amber-800 border-orange-200/50';
                            symbol = '-';
                            desc = 'owes';
                          } else {
                            desc = 'is settled';
                          }

                          return (
                            <div 
                              key={m} 
                              className={`flex items-center justify-between px-3 py-2 border rounded-xl text-xs transition hover:shadow-2xs ${balColor}`}
                            >
                              <div className="flex items-center gap-2">
                                <span className="font-bold">{m}</span>
                                <span className="text-[10px] text-slate-400 font-light italic">({desc})</span>
                              </div>
                              <span className="font-mono font-bold text-xs">
                                {symbol}₹{Math.abs(Math.round(bal)).toLocaleString()}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Debts & Settlement actions (7 cols) */}
                    <div className="lg:col-span-7 space-y-2.5 flex flex-col justify-between">
                      <div>
                        <span className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase">Optimal Settlement Sheet (Debt Simplification)</span>
                        
                        <div className="space-y-2 mt-2 max-h-52 overflow-y-auto pr-1">
                          {settlements.length === 0 ? (
                            <div className="text-center py-8 bg-[#F4F7F2]/60 rounded-xl border border-dashed border-green-200 flex flex-col items-center justify-center space-y-1.5">
                              <CheckCircle className="w-8 h-8 text-emerald-500" />
                              <p className="text-sm font-bold text-[#1B4332]">Everyone is Fully Settled Up!</p>
                              <p className="text-[11px] text-[#1B4332]/60">Nice work. No dynamic debts or reimbursements are pending.</p>
                            </div>
                          ) : (
                            settlements.map((tx, idx) => (
                              <div 
                                key={idx}
                                className="p-3 bg-slate-50 border border-slate-200 hover:border-emerald-300 rounded-xl flex items-center justify-between gap-3 text-xs transition duration-150"
                              >
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="font-extrabold text-[#1B4332]">{tx.from}</span>
                                  <span className="text-slate-400 font-black text-[13px]">→</span>
                                  <span className="font-mono text-amber-600 bg-amber-50 border border-amber-100 rounded px-1.5 py-0.5 font-bold">
                                    pays ₹{Math.round(tx.amount).toLocaleString()}
                                  </span>
                                  <span className="text-slate-400 font-black text-[13px]">→</span>
                                  <span className="font-extrabold text-[#1B4332]">{tx.to}</span>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => {
                                    // Create a settlement entry in the ledger
                                    const amt = Math.round(tx.amount);
                                    const newItem: BudgetItem = {
                                      id: 'settlement_' + Date.now().toString() + '_' + idx,
                                      name: `Settlement: ${tx.from} to ${tx.to}`,
                                      amount: amt,
                                      category: 'Misc',
                                      dayNumber: undefined,
                                      notes: `Manual Splitwise settlement of dynamic balance debts.`,
                                      payer: tx.from,
                                      splitWith: [tx.to],
                                      splitType: 'equal'
                                    };
                                    setBudgetItems(prev => [...prev, newItem]);
                                  }}
                                  className="px-3 py-1.5 bg-[#1B4332] hover:bg-[#2D5A27] text-white font-mono text-[10px] font-bold rounded-lg transition shrink-0 cursor-pointer shadow-3xs"
                                  title="Instantly mark this transaction as Paid"
                                >
                                  Settle Up ✓
                                </button>
                              </div>
                            ))
                          )}
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-100 text-[10px] text-slate-450 font-medium flex items-start gap-1.5 leading-relaxed">
                        <Coins className="w-3.5 h-3.5 text-[#FB8500] shrink-0 mt-0.5" />
                        <span>
                          <strong>Simplify Debts Engine:</strong> Settle Up acts like Splitwise's settlement feature. Clicking it logs an offsetting ledger entry, squaring real-world debts immediately.
                        </span>
                      </div>

                    </div>

                  </div>
                </div>
              );
            })()}

            {/* ADD CUSTOM EXPENSE FORM */}
            <form onSubmit={handleAddExpense} className="bg-[#F4F7F2]/40 p-4 rounded-2xl border border-dashed border-green-250 space-y-4">
              <h3 className="font-bold text-[#1B4332] text-xs uppercase tracking-wider font-mono flex items-center gap-1.5">
                <Plus className="w-4 h-4 text-[#FB8500]" /> Log Custom Expense Item (Fuel, Tolls, Hotels)
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-4">
                  <label htmlFor="expense-name" className="block text-[10px] font-mono text-slate-400 mb-1 uppercase">Expense Label</label>
                  <input
                    id="expense-name"
                    type="text"
                    required
                    value={expenseName}
                    onChange={(e) => setExpenseName(e.target.value)}
                    className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded text-xs focus:border-emerald-500 focus:outline-none"
                    placeholder="e.g. Ooty Chocolate Box"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="expense-amount" className="block text-[10px] font-mono text-slate-400 mb-1 uppercase">Price (₹)</label>
                  <input
                    id="expense-amount"
                    type="number"
                    required
                    value={expenseAmount}
                    onChange={(e) => setExpenseAmount(e.target.value)}
                    className="w-full px-2 py-1.5 bg-white border border-slate-300 rounded text-xs font-mono focus:border-emerald-500 focus:outline-none"
                    placeholder="e.g. 800"
                  />
                </div>

                <div className="sm:col-span-3">
                  <label htmlFor="expense-category" className="block text-[10px] font-mono text-slate-400 mb-1 uppercase">Category</label>
                  <select
                    id="expense-category"
                    value={expenseCategory}
                    onChange={(e) => setExpenseCategory(e.target.value as any)}
                    className="w-full px-2 py-1.5 bg-white border border-slate-300 rounded text-xs focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="Fuel">⛽ Fuel</option>
                    <option value="Food">🍲 Food</option>
                    <option value="Stay">🏨 Stay</option>
                    <option value="Tickets">🎟️ Tickets</option>
                    <option value="Shopping">🛍️ Shopping</option>
                    <option value="Misc">⚙️ Misc</option>
                  </select>
                </div>

                <div className="sm:col-span-3 pb-1">
                  <label htmlFor="expense-day" className="block text-[10px] font-mono text-slate-400 mb-1 uppercase">Travel Day</label>
                  <select
                    id="expense-day"
                    value={expenseDay}
                    onChange={(e) => setExpenseDay(Number(e.target.value))}
                    className="w-full px-2 py-1.5 bg-white border border-slate-300 rounded text-xs focus:border-emerald-500 focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 7].map(d => (
                      <option key={d} value={d}>Day {d}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Splitwise Configuration Submodule */}
              <div className="border border-green-100 bg-white/60 p-3 rounded-xl space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="expense-payer" className="block text-[10px] font-mono text-slate-400 mb-1 uppercase">Paid By (Payer)</label>
                    <select
                      id="expense-payer"
                      value={expensePayer}
                      onChange={(e) => setExpensePayer(e.target.value)}
                      className="w-full px-2 py-1.5 bg-white border border-slate-300 rounded text-xs focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    >
                      {groupMembers.map(m => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 mb-1 uppercase">Split Strategy</label>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setExpenseSplitType('equal')}
                        className={`flex-1 py-1 px-3 rounded text-xs font-bold font-mono transition cursor-pointer ${expenseSplitType === 'equal' ? 'bg-[#1B4332] text-white shadow-3xs' : 'bg-slate-100 text-[#1B4332] hover:bg-green-150'}`}
                      >
                        Split Equally
                      </button>
                      <button
                        type="button"
                        onClick={() => setExpenseSplitType('custom')}
                        className={`flex-1 py-1 px-3 rounded text-xs font-bold font-mono transition cursor-pointer ${expenseSplitType === 'custom' ? 'bg-[#1B4332] text-white shadow-3xs' : 'bg-slate-100 text-[#1B4332] hover:bg-green-150'}`}
                      >
                        Custom Splits
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <span className="block text-[10px] font-mono text-slate-400 mb-1.5 uppercase">Split Distribution Selector</span>
                  
                  {expenseSplitType === 'equal' ? (
                    <div className="p-3 bg-white/95 rounded-lg border border-green-100 space-y-2">
                      <div className="flex justify-between items-center text-[10px] text-[#1B4332]/75 font-mono mb-1">
                        <span>Select who is sharing this expense:</span>
                        <button
                          type="button"
                          onClick={() => {
                            if (expenseSplitWith.length === groupMembers.length || expenseSplitWith.length === 0) {
                              setExpenseSplitWith([groupMembers[0]]);
                            } else {
                              setExpenseSplitWith([]);
                            }
                          }}
                          className="text-[#FB8500] hover:underline cursor-pointer font-bold text-[9px] uppercase tracking-wide"
                        >
                          {(expenseSplitWith.length === 0 || expenseSplitWith.length === groupMembers.length) ? 'Deselect All' : 'Select All'}
                        </button>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        {groupMembers.map(m => {
                          const isChecked = expenseSplitWith.length === 0 || expenseSplitWith.includes(m);
                          const activeSharersCount = expenseSplitWith.length > 0 ? expenseSplitWith.length : groupMembers.length;
                          const singleAmount = Number(expenseAmount) || 0;
                          const shareCost = isChecked ? (singleAmount / activeSharersCount) : 0;

                          return (
                            <label 
                              key={m} 
                              className={`flex items-center gap-2 p-1.5 rounded-lg border text-xs cursor-pointer transition select-none ${isChecked ? 'bg-emerald-50/50 border-emerald-300 text-[#1B4332] font-semibold' : 'bg-slate-50 border-slate-100 text-slate-400'}`}
                            >
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={() => {
                                  const currentIsEmpty = expenseSplitWith.length === 0;
                                  const list = currentIsEmpty ? [...groupMembers] : [...expenseSplitWith];
                                  if (list.includes(m)) {
                                    const next = list.filter(item => item !== m);
                                    setExpenseSplitWith(next);
                                  } else {
                                    setExpenseSplitWith([...list, m]);
                                  }
                                }}
                                className="rounded text-emerald-600 focus:ring-emerald-500 w-3.5 h-3.5"
                              />
                              <span className="truncate flex-grow" title={m}>{m}</span>
                              {isChecked && (
                                <span className="font-mono text-[9px] text-[#FB8500] font-bold">
                                  ₹{Math.round(shareCost).toLocaleString()}
                                </span>
                              )}
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="p-3 bg-white/95 rounded-lg border border-green-100 space-y-2">
                      <div className="flex justify-between items-center text-[10px] text-[#1B4332]/75 font-mono mb-1.5 flex-wrap gap-2">
                        <span>Set explicit rupee amounts for each member:</span>
                        {(() => {
                          const total = Number(expenseAmount) || 0;
                          let assignedSum = 0;
                          groupMembers.forEach(m => {
                            assignedSum += parseFloat(expenseCustomShares[m]) || 0;
                          });
                          const diff = total - assignedSum;
                          return (
                            <strong className={`px-2 py-0.5 rounded text-[9px] font-mono border ${Math.abs(diff) < 0.05 ? 'bg-emerald-50 text-emerald-800 border-emerald-250' : 'bg-amber-50 text-amber-800 border-amber-250'}`}>
                              Shares Added: ₹{assignedSum.toLocaleString()} / Cost: ₹{total.toLocaleString()} 
                              {Math.abs(diff) < 0.05 ? ' (Perfect! ✓)' : ` (Remaining: ₹${diff.toLocaleString()})`}
                            </strong>
                          );
                        })()}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                        {groupMembers.map(m => {
                          const value = expenseCustomShares[m] || '';
                          return (
                            <div key={m} className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-xs">
                              <span className="font-bold text-[#1B4332] truncate flex-grow" title={m}>{m}</span>
                              <span className="text-slate-450 font-mono text-[10px] select-none">₹</span>
                              <input
                                type="number"
                                value={value}
                                onChange={(e) => {
                                  setExpenseCustomShares(prev => ({
                                    ...prev,
                                    [m]: e.target.value
                                  }));
                                }}
                                className="w-20 bg-white font-mono text-xs font-bold text-slate-800 text-right px-1 py-0.5 border border-slate-300 focus:border-emerald-500 rounded outline-none"
                                placeholder="0"
                              />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3">
                <div className="w-full">
                  <input
                    id="expense-notes"
                    type="text"
                    value={expenseNotes}
                    onChange={(e) => setExpenseNotes(e.target.value)}
                    className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded text-xs focus:border-emerald-500 focus:outline-none"
                    placeholder="Provide details/notes... (Optional)"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-5 py-2 cursor-pointer bg-emerald-700 hover:bg-emerald-800 transition text-white text-xs font-mono font-bold rounded-lg whitespace-nowrap"
                >
                  Log Expense
                </button>
              </div>
            </form>

            {/* EXPENSES LOG TABLE */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono tracking-wider text-[#1B4332]/70 uppercase block">Active Expense Log Ledger</span>
              <div className="overflow-x-auto border border-green-100 rounded-xl max-h-72 shadow-2xs">
                <table className="w-full text-left text-xs" id="expenses-table">
                  <thead className="bg-[#F4F7F2] text-[10px] font-mono text-slate-550 uppercase border-b border-green-100 select-none">
                    <tr>
                      <th className="p-3">Day</th>
                      <th className="p-3">Expense & Notes</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Paid By</th>
                      <th className="p-3">Split Breakdowns</th>
                      <th className="p-3 text-right">Amount</th>
                      <th className="p-3 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-light bg-white">
                    {budgetItems.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="text-center py-8 text-slate-400">
                          No historical logs listed. Go ahead and add some expense metrics!
                        </td>
                      </tr>
                    ) : (
                      [...budgetItems].sort((a,b) => (a.dayNumber || 0) - (b.dayNumber || 0)).map((item) => {
                        let catBadg = 'bg-slate-100 text-slate-700';
                        if (item.category === 'Fuel') catBadg = 'bg-amber-100 text-amber-800';
                        if (item.category === 'Stay') catBadg = 'bg-indigo-100 text-indigo-800';
                        if (item.category === 'Tickets') catBadg = 'bg-emerald-100 text-emerald-800';
                        if (item.category === 'Food') catBadg = 'bg-rose-100 text-rose-800';

                        const payer = item.payer || groupMembers[0] || 'Sriram (You)';
                        const splitWithList = item.splitWith && item.splitWith.length > 0
                          ? item.splitWith
                          : [...groupMembers];

                        return (
                          <tr key={item.id} className="hover:bg-slate-50/50 transition duration-155">
                            <td className="p-3 font-mono font-bold text-slate-600">
                              {item.dayNumber ? `Day ${item.dayNumber}` : 'Global'}
                            </td>
                            <td className="p-3 max-w-[200px]">
                              <div className="font-bold text-slate-800 text-xs leading-tight">{item.name}</div>
                              {item.notes && (
                                <div className="text-[10px] text-slate-400 font-medium italic mt-0.5 truncate" title={item.notes}>
                                  {item.notes}
                                </div>
                              )}
                            </td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 rounded text-[9px] font-mono uppercase font-semibold ${catBadg}`}>
                                {item.category}
                              </span>
                            </td>
                            <td className="p-3 font-semibold text-slate-700 text-xs">
                              {payer}
                            </td>
                            <td className="p-3 text-slate-500 text-[11px] font-mono leading-tight">
                              {item.splitType === 'custom' ? (
                                <div>
                                  <span className="text-amber-600 font-bold">✏️ Custom Split</span>
                                  <div className="text-[9px] text-slate-400 truncate mt-0.5 max-w-[170px]" title={Object.entries(item.customShares || {}).map(([k,v]) => `${k}: ₹${v}`).join(', ')}>
                                    {Object.entries(item.customShares || {}).filter(([_, val]) => Number(val) > 0).map(([k, v]) => `${k}: ₹${Number(v).toLocaleString()}`).join(', ')}
                                  </div>
                                </div>
                              ) : (
                                <div>
                                  {splitWithList.length === groupMembers.length ? (
                                    <span className="text-emerald-700 font-semibold">👥 Split Equally ({numMembers} crew)</span>
                                  ) : (
                                    <span className="text-[#FB8500] font-semibold">👥 Split ({splitWithList.length} of {numMembers})</span>
                                  )}
                                  <div className="text-[9px] text-slate-400 mt-0.5 max-w-[170px] truncate" title={splitWithList.join(', ')}>
                                    Shares: {splitWithList.join(', ')}
                                  </div>
                                </div>
                              )}
                            </td>
                            <td className="p-3 text-right font-mono font-bold text-slate-900 text-xs whitespace-nowrap">
                              ₹{item.amount.toLocaleString()}
                            </td>
                            <td className="p-3 text-center">
                              <button
                                onClick={() => handleDeleteExpense(item.id)}
                                className="p-1 text-slate-450 hover:text-red-500 hover:bg-red-50 rounded transition cursor-pointer"
                                title="Delete expense"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>

          {/* MONSOON BAG CHECKLIST & PACKING (5 cols) */}
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl shadow-sm border border-green-105 space-y-6" id="packing-assistant-card">
            
            <div className="border-b border-green-50 pb-4">
              <h2 className="font-extrabold text-[#1B4332] text-lg flex items-center gap-2 underline decoration-[#FB8500] decoration-4 underline-offset-4 font-display">
                <Backpack className="w-5 h-5 text-[#FB8500] bg-orange-50 p-0.5 rounded border border-orange-200" />
                Monsoon Bag Checklist
              </h2>
              <p className="text-xs text-[#1B4332]/60 mt-2 font-medium">July is extremely wet in Coorg & Munnar. Keep gear secure.</p>
            </div>

            {/* Packing checklist filter options */}
            <div className="flex gap-1 justify-between items-center text-xs pb-1 select-none">
              <span className="text-[#1B4332]/60 font-mono text-[10px] uppercase font-bold">Filter Bags</span>
              <div className="flex gap-1 border border-green-100 rounded-lg bg-[#F4F7F2] p-1">
                {(['All', 'Packed', 'Unpacked'] as const).map((filt) => (
                  <button
                    key={filt}
                    onClick={() => setPackingFilter(filt)}
                    className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold transition cursor-pointer ${packingFilter === filt ? 'bg-[#1B4332] text-white shadow-2xs' : 'bg-transparent text-[#1B4332]/60 hover:text-[#1B4332]'}`}
                  >
                    {filt}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive items list */}
            <div className="space-y-2 border border-green-50 rounded-xl bg-[#F4F7F2]/40 p-3 max-h-[18rem] overflow-y-auto">
              {filteredPackingList.length === 0 ? (
                <div className="text-center py-10 text-[#1B4332]/55 text-xs font-mono">
                  No packing items fulfill this filter scope.
                </div>
              ) : (
                filteredPackingList.map((item) => {
                  let badge = 'bg-[#F4F7F2] text-[#1B4332] border-green-100';
                  if (item.category === 'Monsoon Gear') badge = 'bg-green-50 text-[#1B4332] border-green-205';
                  if (item.category === 'First Aid') badge = 'bg-rose-50 text-rose-700 border-rose-200';
                  if (item.category === 'Documents') badge = 'bg-orange-50 text-[#FB8500] border-orange-200';

                  return (
                    <div 
                      key={item.id}
                      className={`flex items-center justify-between p-2.5 rounded-lg border bg-white shadow-3xs transition-all ${item.packed ? 'border-green-200 opacity-65' : 'border-[#E2E8DF]'}`}
                    >
                      <label id={`lbl-pack-${item.id}`} className="flex items-center gap-2.5 cursor-pointer flex-1 select-none text-xs text-[#1B4332]">
                        <input
                          type="checkbox"
                          checked={item.packed}
                          onChange={() => togglePackingItem(item.id)}
                          className="w-4 h-4 rounded text-[#1B4332] focus:ring-[#1B4332] accent-[#1B4332] cursor-pointer"
                        />
                        <span className={`transition-all ${item.packed ? 'line-through text-[#1B4332]/50' : 'font-semibold'}`}>
                          {item.item}
                        </span>
                      </label>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-[8px] font-mono uppercase font-bold border ${badge}`}>
                          {item.category}
                        </span>
                        <button
                          onClick={() => handleDeletePackingItem(item.id)}
                          className="p-1 hover:text-red-500 hover:bg-slate-100 rounded transition cursor-pointer text-[#1B4332]/30"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Quick add custom packing items */}
            <form onSubmit={handleAddPackingItem} className="bg-[#F4F7F2]/50 p-4 rounded-xl border border-green-100 space-y-3">
              <span className="text-[10px] font-mono font-bold uppercase text-[#1B4332]/70 block">Add Custom Bag Needs</span>
              
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                <input
                  type="text"
                  required
                  value={newItemText}
                  onChange={(e) => setNewItemText(e.target.value)}
                  className="sm:col-span-12 px-3 py-1.5 bg-white border border-green-100 rounded text-xs focus:border-[#1B4332] focus:outline-none focus:ring-1 focus:ring-[#1B4332]"
                  placeholder="e.g. Anti-mist spray, DSLR cover"
                />
                
                <select
                  value={newItemCat}
                  onChange={(e) => setNewItemCat(e.target.value as any)}
                  className="sm:col-span-8 px-2 py-1.5 bg-white border border-green-100 rounded text-xs focus:border-[#1B4332] focus:outline-none cursor-pointer"
                >
                  <option value="Monsoon Gear">☔ Monsoon Gear</option>
                  <option value="Clothing">👕 Clothing</option>
                  <option value="Electronics">📷 Electronics</option>
                  <option value="Documents">📁 Documents</option>
                  <option value="First Aid">💊 First Aid</option>
                  <option value="Toiletries">🧼 Toiletries</option>
                </select>

                <button
                  type="submit"
                  className="sm:col-span-4 py-1.5 cursor-pointer bg-[#1B4332] hover:bg-[#2D5A27] transition text-white text-xs font-mono font-bold rounded-lg whitespace-nowrap shadow-xs"
                >
                  Add Needed
                </button>
              </div>
            </form>

            {/* GHAT ROAD SAFE SCHOOL BULLETIN */}
            <div className="bg-[#2D5A27] text-white p-5 rounded-2xl shadow-md space-y-2.5 border border-[#1B4332]">
              <h3 className="font-bold flex items-center gap-1.5 text-white border-b border-white/20 pb-2 text-[11px] font-mono uppercase tracking-wider">
                <ShieldAlert className="w-4 h-4 text-[#FB8500]" /> SOUTH INDIA GHAT ROAD RULES:
              </h3>
              <ul className="list-decimal pl-4 gap-1.5 flex flex-col font-light text-green-50/90">
                <li>
                  <strong>Brake Fade Rule:</strong> Descending Ooty's 36 hairpin bends or Kodaikanal paths requires 2nd gear braking. Continuous friction causes caliper smoke!
                </li>
                <li>
                  <strong>Silence in Bylakuppe:</strong> The Kushalnagar Buddhist Golden temple demands silence inside. Do not make voice calls in prayer parameters.
                </li>
                <li>
                  <strong>July Leeches Factor:</strong> Heavy rains invite thousands of tiny bloodsucking land-leeches on grass in Kudremukh/Netravati. Wrap ankles in salt-infused socks!
                </li>
              </ul>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
