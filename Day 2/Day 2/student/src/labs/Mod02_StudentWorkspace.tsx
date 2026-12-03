import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 02 — KSRTC BUS FARE SEGREGATOR & CALCULATOR
// Built with:
// • Typed CustomButton component with optional props (color?, disabled?, active?)
//   and default destructuring values (color = 'blue')
// • Composable FareBox component using {children} (Zero Prop Drilling!)
// • Upward callback functions (onPress={() => ...}) updating parent state
// ============================================================================

type RouteCategory = 'within_state' | 'inter_state';
type AcType = 'Non-AC' | 'AC';
type ServiceType = 'Normal' | 'Non-Stop' | 'Sleeper';

interface RouteOption {
  id: string;
  from: string;
  to: string;
  stateLabel: string;
  distanceKm: number;
  baseFare: number;
  category: RouteCategory;
}

interface BusModel {
  id: string;
  name: string;
  subtitle: string;
  acType: AcType;
  serviceType: ServiceType;
  multiplier: number;
  shaktiEligible: boolean;
}

const ROUTES: RouteOption[] = [
  // Within State (Intra-State • Karnataka)
  {
    id: 'hs-blr',
    from: 'Hassan',
    to: 'Bangalore',
    stateLabel: 'Karnataka',
    distanceKm: 185,
    baseFare: 210,
    category: 'within_state'
  },
  {
    id: 'mys-blr',
    from: 'Mysore',
    to: 'Bangalore',
    stateLabel: 'Karnataka',
    distanceKm: 145,
    baseFare: 170,
    category: 'within_state'
  },
  {
    id: 'mng-blr',
    from: 'Mangalore',
    to: 'Bangalore',
    stateLabel: 'Karnataka',
    distanceKm: 350,
    baseFare: 390,
    category: 'within_state'
  },
  {
    id: 'hub-blr',
    from: 'Hubballi',
    to: 'Bangalore',
    stateLabel: 'Karnataka',
    distanceKm: 410,
    baseFare: 450,
    category: 'within_state'
  },
  {
    id: 'smg-blr',
    from: 'Shivamogga',
    to: 'Bangalore',
    stateLabel: 'Karnataka',
    distanceKm: 280,
    baseFare: 310,
    category: 'within_state'
  },

  // Inter-State (Outside Karnataka)
  {
    id: 'blr-chn',
    from: 'Bangalore',
    to: 'Chennai',
    stateLabel: 'Tamil Nadu',
    distanceKm: 350,
    baseFare: 430,
    category: 'inter_state'
  },
  {
    id: 'blr-cbe',
    from: 'Bangalore',
    to: 'Coimbatore',
    stateLabel: 'Tamil Nadu',
    distanceKm: 365,
    baseFare: 445,
    category: 'inter_state'
  },
  {
    id: 'blr-hyd',
    from: 'Bangalore',
    to: 'Hyderabad',
    stateLabel: 'Telangana',
    distanceKm: 570,
    baseFare: 680,
    category: 'inter_state'
  },
  {
    id: 'blr-cok',
    from: 'Bangalore',
    to: 'Kochi',
    stateLabel: 'Kerala',
    distanceKm: 550,
    baseFare: 660,
    category: 'inter_state'
  },
  {
    id: 'blr-pun',
    from: 'Bangalore',
    to: 'Pune',
    stateLabel: 'Maharashtra',
    distanceKm: 840,
    baseFare: 980,
    category: 'inter_state'
  }
];

const BUS_MODELS: BusModel[] = [
  {
    id: 'normal-sarige',
    name: 'Karnataka Sarige',
    subtitle: 'All-stop regular service',
    acType: 'Non-AC',
    serviceType: 'Normal',
    multiplier: 1.0,
    shaktiEligible: true
  },
  {
    id: 'nonstop-express',
    name: 'Non-Stop Express',
    subtitle: 'Limited stops • Faster transit',
    acType: 'Non-AC',
    serviceType: 'Non-Stop',
    multiplier: 1.25,
    shaktiEligible: true
  },
  {
    id: 'non-ac-sleeper',
    name: 'Non-AC Sleeper',
    subtitle: 'Overnight sleeper berths',
    acType: 'Non-AC',
    serviceType: 'Sleeper',
    multiplier: 1.6,
    shaktiEligible: false
  },
  {
    id: 'ac-seater',
    name: 'Airavat Club Class',
    subtitle: 'AC Multi-Axle Non-Stop Seater',
    acType: 'AC',
    serviceType: 'Non-Stop',
    multiplier: 1.85,
    shaktiEligible: false
  },
  {
    id: 'ac-sleeper',
    name: 'Ambari Dream Class',
    subtitle: 'AC Luxury Sleeper Coach',
    acType: 'AC',
    serviceType: 'Sleeper',
    multiplier: 2.3,
    shaktiEligible: false
  }
];

interface CustomButtonProps {
  label: string;
  color?: 'blue' | 'green' | 'orange' | 'red' | 'slate';
  disabled?: boolean;
  active?: boolean;
  onPress: () => void;
}

const BUTTON_COLORS: Record<NonNullable<CustomButtonProps['color']>, string> = {
  blue: '#2563eb',
  green: '#16a34a',
  orange: '#ea580c',
  red: '#dc2626',
  slate: '#475569'
};

// 1. Typed Button Component with Optional Props + Default Destructuring Values
const CustomButton: React.FC<CustomButtonProps> = ({
  label,
  color = 'blue',
  disabled = false,
  active = false,
  onPress
}) => {
  const bgColor = disabled ? '#cbd5e1' : active ? BUTTON_COLORS[color] : '#f1f5f9';
  const textColor = disabled ? '#64748b' : active ? '#ffffff' : '#1e293b';
  const borderColor = disabled ? '#cbd5e1' : active ? BUTTON_COLORS[color] : '#cbd5e1';

  return (
    <button
      type="button"
      onClick={onPress}
      disabled={disabled}
      style={{
        padding: '8px 14px',
        borderRadius: '8px',
        border: `1.5px solid ${borderColor}`,
        backgroundColor: bgColor,
        color: textColor,
        fontWeight: 700,
        fontSize: '13px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'all 0.15s ease'
      }}
    >
      {label}
    </button>
  );
};

// 2. Composable Container Component (Zero Prop Drilling using {children}!)
const FareBox: React.FC<{
  title: string;
  badgeText?: string;
  children: React.ReactNode;
}> = ({ title, badgeText, children }) => {
  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #cbd5e1',
        borderRadius: '12px',
        padding: '16px 18px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid #f1f5f9',
          paddingBottom: '8px',
          gap: '8px',
          flexWrap: 'wrap'
        }}
      >
        <strong style={{ fontSize: '15px', color: '#0f172a' }}>{title}</strong>
        {badgeText && (
          <span
            style={{
              fontSize: '12px',
              fontWeight: 700,
              color: '#1e40af',
              backgroundColor: '#dbeafe',
              padding: '3px 10px',
              borderRadius: '999px'
            }}
          >
            {badgeText}
          </span>
        )}
      </div>
      {children}
    </div>
  );
};

// 3. Parent Component Holding State & Passing Upward Callbacks
export const Mod02_StudentWorkspace: React.FC = () => {
  const [category, setCategory] = useState<RouteCategory>('within_state');
  const [selectedRouteId, setSelectedRouteId] = useState<string>('hs-blr');
  const [acFilter, setAcFilter] = useState<'ALL' | AcType>('ALL');
  const [selectedBusId, setSelectedBusId] = useState<string>('normal-sarige');
  const [isWoman, setIsWoman] = useState<boolean>(false);
  const [hasAadhaar, setHasAadhaar] = useState<boolean>(false);
  const [passengers, setPassengers] = useState<number>(1);

  const visibleRoutes = ROUTES.filter((r) => r.category === category);
  const selectedRoute =
    visibleRoutes.find((r) => r.id === selectedRouteId) ?? visibleRoutes[0];

  const visibleBuses =
    acFilter === 'ALL' ? BUS_MODELS : BUS_MODELS.filter((b) => b.acType === acFilter);
  const selectedBus =
    BUS_MODELS.find((b) => b.id === selectedBusId) ?? BUS_MODELS[0];

  const handleCategoryChange = (nextCategory: RouteCategory) => {
    setCategory(nextCategory);
    const firstRoute = ROUTES.find((r) => r.category === nextCategory);
    if (firstRoute) {
      setSelectedRouteId(firstRoute.id);
    }
  };

  const handleAcFilterChange = (nextFilter: 'ALL' | AcType) => {
    setAcFilter(nextFilter);
    if (nextFilter !== 'ALL' && selectedBus.acType !== nextFilter) {
      const firstMatchingBus = BUS_MODELS.find((b) => b.acType === nextFilter);
      if (firstMatchingBus) setSelectedBusId(firstMatchingBus.id);
    }
  };

  const handleReset = () => {
    setCategory('within_state');
    setSelectedRouteId('hs-blr');
    setAcFilter('ALL');
    setSelectedBusId('normal-sarige');
    setIsWoman(false);
    setHasAadhaar(false);
    setPassengers(1);
  };

  const singleTicketFare = Math.round(selectedRoute.baseFare * selectedBus.multiplier);
  const isShaktiFree =
    category === 'within_state' &&
    isWoman &&
    hasAadhaar &&
    selectedBus.shaktiEligible;

  const finalPerPersonFare = isShaktiFree ? 0 : singleTicketFare;
  const totalFare = finalPerPersonFare * passengers;

  let shaktiMessage = '';
  if (isWoman) {
    if (!hasAadhaar) {
      shaktiMessage =
        'Show Aadhaar Card to avail ₹0 FREE ticket (Shakti Scheme) on Within-State Non-AC Normal / Non-Stop buses.';
    } else if (category === 'inter_state') {
      shaktiMessage =
        'Aadhaar verified, but Shakti free ticket applies only to Within-State (Karnataka) routes — regular Inter-State fare applies.';
    } else if (!selectedBus.shaktiEligible) {
      shaktiMessage =
        'Aadhaar verified, but Shakti free ticket excludes AC and Sleeper coaches — regular fare applies.';
    } else {
      shaktiMessage =
        'Shakti Scheme Applied! Free ₹0 ticket unlocked for Woman passenger with Aadhaar Card.';
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', textAlign: 'left' }}>
      {/* Header Banner */}
      <div
        style={{
          backgroundColor: '#991b1b',
          color: '#ffffff',
          borderRadius: '12px',
          padding: '16px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div>
          <div style={{ fontSize: '18px', fontWeight: 800 }}>
            🚌 KSRTC Bus Fare Segregator
          </div>
          <div style={{ fontSize: '12.5px', color: '#fecaca', marginTop: '2px' }}>
            Within-State &amp; Inter-State Routes • AC / Non-AC • Normal, Non-Stop &amp; Sleeper • Women Shakti Scheme
          </div>
        </div>
        <CustomButton label="Reset Fare" color="red" active onPress={handleReset} />
      </div>

      {/* Section 1: Route Category & Route Selection */}
      <FareBox
        title="1. Select Route Category & Destination"
        badgeText={category === 'within_state' ? 'Within State (Karnataka)' : 'Inter-State'}
      >
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <CustomButton
            label="Within State (Karnataka)"
            color="blue"
            active={category === 'within_state'}
            onPress={() => handleCategoryChange('within_state')}
          />
          <CustomButton
            label="Inter-State (TN / TS / KL / MH)"
            color="orange"
            active={category === 'inter_state'}
            onPress={() => handleCategoryChange('inter_state')}
          />
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {visibleRoutes.map((route) => (
            <CustomButton
              key={route.id}
              label={`${route.from} → ${route.to} (${route.distanceKm} km)`}
              color={category === 'within_state' ? 'blue' : 'orange'}
              active={selectedRoute.id === route.id}
              onPress={() => setSelectedRouteId(route.id)}
            />
          ))}
        </div>

        <div style={{ fontSize: '12.5px', color: '#475569' }}>
          Selected Route:{' '}
          <strong>
            {selectedRoute.from} → {selectedRoute.to} ({selectedRoute.stateLabel})
          </strong>{' '}
          • Base Standard Fare: <strong>₹{selectedRoute.baseFare}</strong>
        </div>
      </FareBox>

      {/* Section 2: Bus Model Segregation (AC/Non-AC + Normal/Non-Stop/Sleeper) */}
      <FareBox
        title="2. Bus Model Segregation (AC / Non-AC & Service Type)"
        badgeText={`${selectedBus.acType} • ${selectedBus.serviceType}`}
      >
        {/* AC vs Non-AC Filter */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: '12.5px', fontWeight: 700, color: '#475569' }}>
            Filter Coach:
          </span>
          <CustomButton
            label="All Models"
            color="slate"
            active={acFilter === 'ALL'}
            onPress={() => handleAcFilterChange('ALL')}
          />
          <CustomButton
            label="Non-AC Only"
            color="green"
            active={acFilter === 'Non-AC'}
            onPress={() => handleAcFilterChange('Non-AC')}
          />
          <CustomButton
            label="AC Only"
            color="blue"
            active={acFilter === 'AC'}
            onPress={() => handleAcFilterChange('AC')}
          />
        </div>

        {/* Segregated Bus Model Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '10px'
          }}
        >
          {visibleBuses.map((bus) => {
            const busFare = Math.round(selectedRoute.baseFare * bus.multiplier);
            const busIsFree =
              category === 'within_state' &&
              isWoman &&
              hasAadhaar &&
              bus.shaktiEligible;
            const isSelected = selectedBus.id === bus.id;

            return (
              <div
                key={bus.id}
                style={{
                  border: isSelected ? '2px solid #2563eb' : '1px solid #e2e8f0',
                  backgroundColor: isSelected ? '#eff6ff' : '#f8fafc',
                  borderRadius: '10px',
                  padding: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '8px'
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    <strong style={{ fontSize: '13.5px', color: '#0f172a' }}>
                      {bus.name}
                    </strong>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        padding: '2px 7px',
                        borderRadius: '999px',
                        backgroundColor: bus.acType === 'AC' ? '#dbeafe' : '#dcfce7',
                        color: bus.acType === 'AC' ? '#1d4ed8' : '#15803d'
                      }}
                    >
                      {bus.acType}
                    </span>
                  </div>
                  <div style={{ fontSize: '12px', color: '#64748b', marginTop: '3px' }}>
                    Type: <strong>{bus.serviceType}</strong> • {bus.subtitle}
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: '4px'
                  }}
                >
                  <div>
                    {busIsFree ? (
                      <span style={{ fontSize: '14px', fontWeight: 800, color: '#16a34a' }}>
                        FREE (₹0){' '}
                        <span
                          style={{
                            textDecoration: 'line-through',
                            color: '#94a3b8',
                            fontSize: '12px',
                            fontWeight: 600
                          }}
                        >
                          ₹{busFare}
                        </span>
                      </span>
                    ) : (
                      <span style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a' }}>
                        ₹{busFare}
                      </span>
                    )}
                  </div>
                  <CustomButton
                    label={isSelected ? '✓ Selected' : 'Select'}
                    color="blue"
                    active={isSelected}
                    onPress={() => setSelectedBusId(bus.id)}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </FareBox>

      {/* Section 3: Passenger Details & Women Free Ticket (Aadhaar / Shakti) */}
      <FareBox
        title="3. Passenger Eligibility & Aadhaar Verification"
        badgeText={isShaktiFree ? 'Shakti Free Ticket Active' : 'Standard Tariff'}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px'
          }}
        >
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <CustomButton
              label="Male / General Passenger"
              color="slate"
              active={!isWoman}
              onPress={() => {
                setIsWoman(false);
                setHasAadhaar(false);
              }}
            />
            <CustomButton
              label="Woman Passenger"
              color="green"
              active={isWoman}
              onPress={() => setIsWoman(true)}
            />
            {isWoman && (
              <CustomButton
                label={hasAadhaar ? '✓ Aadhaar Card Verified' : 'Show Aadhaar Card'}
                color="green"
                active={hasAadhaar}
                onPress={() => setHasAadhaar((prev) => !prev)}
              />
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '13px', fontWeight: 700, color: '#334155' }}>
              Passengers:
            </span>
            <CustomButton
              label="−"
              color="slate"
              disabled={passengers <= 1}
              onPress={() => setPassengers((p) => Math.max(1, p - 1))}
            />
            <strong style={{ minWidth: '20px', textAlign: 'center', fontSize: '14px' }}>
              {passengers}
            </strong>
            <CustomButton
              label="+"
              color="slate"
              disabled={passengers >= 6}
              onPress={() => setPassengers((p) => Math.min(6, p + 1))}
            />
          </div>
        </div>

        {shaktiMessage && (
          <div
            style={{
              padding: '10px 12px',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: 600,
              backgroundColor: isShaktiFree ? '#dcfce7' : '#fef3c7',
              color: isShaktiFree ? '#166534' : '#92400e',
              border: `1px solid ${isShaktiFree ? '#86efac' : '#fde68a'}`
            }}
          >
            {isShaktiFree ? '🪪 ' : 'ℹ️ '}
            {shaktiMessage}
          </div>
        )}
      </FareBox>

      {/* Section 4: Final Fare Summary */}
      <FareBox
        title="4. KSRTC Ticket Fare Summary"
        badgeText={`${passengers} ${passengers === 1 ? 'Ticket' : 'Tickets'}`}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            backgroundColor: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '10px',
            padding: '14px 16px'
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '13px' }}>
            <div>
              <strong>Route:</strong> {selectedRoute.from} → {selectedRoute.to} (
              {category === 'within_state' ? 'Within State' : `Inter-State • ${selectedRoute.stateLabel}`})
            </div>
            <div>
              <strong>Bus Model:</strong> {selectedBus.name} ({selectedBus.acType} •{' '}
              {selectedBus.serviceType})
            </div>
            <div>
              <strong>Fare Breakdown:</strong>{' '}
              {isShaktiFree
                ? `₹0 × ${passengers} (Shakti Free Ticket — saved ₹${singleTicketFare * passengers})`
                : `₹${singleTicketFare} × ${passengers}`}
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '12px', color: '#64748b', fontWeight: 700 }}>
              TOTAL PAYABLE
            </div>
            <div
              style={{
                fontSize: '24px',
                fontWeight: 900,
                color: isShaktiFree ? '#16a34a' : '#0f172a'
              }}
            >
              ₹{totalFare}
            </div>
          </div>
        </div>
      </FareBox>
    </div>
  );
};
