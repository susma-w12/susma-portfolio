import * as THREE from "three";

/**
 * Builds a highly detailed procedural vintage freight delivery truck.
 * Features:
 * - Vintage crimson cab with cream roof and brass radiator grille
 * - Spoked rolling wheels with rubber tires
 * - Flatbed cargo bay with timber bed and wooden side stakes
 * - Functional hinged tailgate ramp that lowers for crate unloading
 * - Headlights with warm ambient glow
 */
export function buildVintageTruck() {
  const truckGroup = new THREE.Group();
  truckGroup.name = "VintageTruck";

  // Common Materials
  const crimsonMat = new THREE.MeshStandardMaterial({
    color: 0x8F1D1D,
    roughness: 0.45,
    metalness: 0.25,
  });

  const darkCrimsonMat = new THREE.MeshStandardMaterial({
    color: 0x5C1111,
    roughness: 0.55,
    metalness: 0.2,
  });

  const creamMat = new THREE.MeshStandardMaterial({
    color: 0xFAF3DE,
    roughness: 0.5,
    metalness: 0.1,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xE0B55E,
    roughness: 0.35,
    metalness: 0.8,
  });

  const darkIronMat = new THREE.MeshStandardMaterial({
    color: 0x242424,
    roughness: 0.85,
    metalness: 0.6,
  });

  const woodBedMat = new THREE.MeshStandardMaterial({
    color: 0x967341,
    roughness: 0.85,
    metalness: 0.05,
  });

  const woodStakeMat = new THREE.MeshStandardMaterial({
    color: 0x7A5B30,
    roughness: 0.85,
    metalness: 0.05,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xBAE6FD,
    transmission: 0.8,
    opacity: 0.85,
    transparent: true,
    roughness: 0.1,
    ior: 1.5,
  });

  const headlightLensMat = new THREE.MeshStandardMaterial({
    color: 0xFEF08A,
    emissive: 0xFDE047,
    emissiveIntensity: 1.8,
    roughness: 0.2,
  });

  const tireMat = new THREE.MeshStandardMaterial({
    color: 0x18181B,
    roughness: 0.9,
    metalness: 0.1,
  });

  // ==========================================
  // 1. CHASSIS FRAME & AXLES
  // ==========================================
  const chassisGeom = new THREE.BoxGeometry(9.2, 0.35, 1.8);
  const chassisMesh = new THREE.Mesh(chassisGeom, darkIronMat);
  chassisMesh.position.set(-0.2, 0.95, 0);
  chassisMesh.castShadow = true;
  truckGroup.add(chassisMesh);

  // Front Bumper
  const bumperGeom = new THREE.BoxGeometry(0.3, 0.45, 2.7);
  const bumperMesh = new THREE.Mesh(bumperGeom, darkIronMat);
  bumperMesh.position.set(4.45, 0.75, 0);
  bumperMesh.castShadow = true;
  truckGroup.add(bumperMesh);

  // Brass Bumper Overriders
  const overriderGeom = new THREE.BoxGeometry(0.15, 0.6, 0.15);
  const leftOverrider = new THREE.Mesh(overriderGeom, brassMat);
  leftOverrider.position.set(4.55, 0.85, 0.8);
  const rightOverrider = leftOverrider.clone();
  rightOverrider.position.set(4.55, 0.85, -0.8);
  truckGroup.add(leftOverrider, rightOverrider);

  // Fuel Tank (Cylinder along side)
  const fuelTankGeom = new THREE.CylinderGeometry(0.35, 0.35, 1.4, 16);
  const fuelTank = new THREE.Mesh(fuelTankGeom, darkIronMat);
  fuelTank.rotation.x = Math.PI / 2;
  fuelTank.position.set(0.2, 0.85, -1.15);
  truckGroup.add(fuelTank);

  // Exhaust Pipe & Muffler
  const exhaustMufflerGeom = new THREE.CylinderGeometry(0.18, 0.18, 1.5, 12);
  const exhaustMuffler = new THREE.Mesh(exhaustMufflerGeom, darkIronMat);
  exhaustMuffler.rotation.z = Math.PI / 2;
  exhaustMuffler.position.set(0.1, 0.85, 1.05);
  truckGroup.add(exhaustMuffler);

  const exhaustPipeGeom = new THREE.CylinderGeometry(0.08, 0.08, 1.8, 10);
  const exhaustPipe = new THREE.Mesh(exhaustPipeGeom, darkIronMat);
  exhaustPipe.position.set(-0.7, 1.8, 1.15);
  truckGroup.add(exhaustPipe);

  // ==========================================
  // 2. SPOKED WHEELS WITH TIRES
  // ==========================================
  const wheels = [];
  const createWheel = (x, y, z) => {
    const wheelGroup = new THREE.Group();
    wheelGroup.position.set(x, y, z);

    // Rubber Tire
    const tireGeom = new THREE.CylinderGeometry(0.68, 0.68, 0.42, 24);
    const tire = new THREE.Mesh(tireGeom, tireMat);
    tire.rotation.x = Math.PI / 2;
    tire.castShadow = true;
    wheelGroup.add(tire);

    // Rim Outer Ring
    const rimGeom = new THREE.CylinderGeometry(0.48, 0.48, 0.44, 20);
    const rim = new THREE.Mesh(rimGeom, darkIronMat);
    rim.rotation.x = Math.PI / 2;
    wheelGroup.add(rim);

    // Brass Hubcap
    const hubGeom = new THREE.CylinderGeometry(0.2, 0.2, 0.48, 16);
    const hub = new THREE.Mesh(hubGeom, brassMat);
    hub.rotation.x = Math.PI / 2;
    wheelGroup.add(hub);

    // 6 Spoke crossbars
    for (let s = 0; s < 3; s++) {
      const spokeGeom = new THREE.BoxGeometry(0.85, 0.08, 0.43);
      const spoke = new THREE.Mesh(spokeGeom, brassMat);
      spoke.rotation.y = (s * Math.PI) / 3;
      wheelGroup.add(spoke);
    }

    truckGroup.add(wheelGroup);
    wheels.push(wheelGroup);
    return wheelGroup;
  };

  createWheel(2.8, 0.68, 1.25);   // Front Left
  createWheel(2.8, 0.68, -1.25);  // Front Right
  createWheel(-1.6, 0.68, 1.25);  // Rear Left (Forward)
  createWheel(-1.6, 0.68, -1.25); // Rear Right (Forward)
  createWheel(-3.2, 0.68, 1.25);  // Rear Left (Aft)
  createWheel(-3.2, 0.68, -1.25); // Rear Right (Aft)

  // ==========================================
  // 3. VINTAGE DRIVER CABIN (CRIMSON & CREAM)
  // ==========================================
  const cabGroup = new THREE.Group();
  cabGroup.position.set(2.4, 1.1, 0);

  // Lower Cab Hood / Engine Compartment
  const hoodGeom = new THREE.BoxGeometry(1.9, 1.35, 1.8);
  const hood = new THREE.Mesh(hoodGeom, crimsonMat);
  hood.position.set(0.95, 0.68, 0);
  hood.castShadow = true;
  cabGroup.add(hood);

  // Radiator Grille (Front)
  const grilleSurroundGeom = new THREE.BoxGeometry(0.2, 1.3, 1.5);
  const grilleSurround = new THREE.Mesh(grilleSurroundGeom, brassMat);
  grilleSurround.position.set(1.92, 0.68, 0);
  cabGroup.add(grilleSurround);

  const grilleCoreGeom = new THREE.BoxGeometry(0.15, 1.15, 1.3);
  const grilleCore = new THREE.Mesh(grilleCoreGeom, darkIronMat);
  grilleCore.position.set(1.98, 0.68, 0);
  cabGroup.add(grilleCore);

  // Vintage Brass Headlights with Warm Glowing Lenses
  const headlightHousingGeom = new THREE.CylinderGeometry(0.22, 0.16, 0.35, 16);
  const leftHeadlight = new THREE.Mesh(headlightHousingGeom, brassMat);
  leftHeadlight.rotation.z = -Math.PI / 2;
  leftHeadlight.position.set(1.95, 0.95, 0.85);

  const leftLensGeom = new THREE.CylinderGeometry(0.2, 0.2, 0.05, 16);
  const leftLens = new THREE.Mesh(leftLensGeom, headlightLensMat);
  leftLens.rotation.z = -Math.PI / 2;
  leftLens.position.set(2.13, 0.95, 0.85);

  const rightHeadlight = leftHeadlight.clone();
  rightHeadlight.position.set(1.95, 0.95, -0.85);
  const rightLens = leftLens.clone();
  rightLens.position.set(2.13, 0.95, -0.85);

  cabGroup.add(leftHeadlight, leftLens, rightHeadlight, rightLens);

  // Main Cab Body (Seats & Doors)
  const cabBodyGeom = new THREE.BoxGeometry(1.8, 1.4, 2.2);
  const cabBody = new THREE.Mesh(cabBodyGeom, crimsonMat);
  cabBody.position.set(-0.6, 0.7, 0);
  cabBody.castShadow = true;
  cabGroup.add(cabBody);

  // Upper Cab Roof (Cream Vintage Enamel)
  const cabRoofGeom = new THREE.BoxGeometry(1.6, 1.0, 2.15);
  const cabRoof = new THREE.Mesh(cabRoofGeom, creamMat);
  cabRoof.position.set(-0.55, 1.85, 0);
  cabRoof.castShadow = true;
  cabGroup.add(cabRoof);

  // Cab Roof Visor / Sunshade (Brass)
  const visorGeom = new THREE.BoxGeometry(0.45, 0.08, 2.2);
  const visor = new THREE.Mesh(visorGeom, brassMat);
  visor.position.set(0.3, 2.25, 0);
  visor.rotation.z = -0.15;
  cabGroup.add(visor);

  // Front Windshield Glass
  const windshieldGeom = new THREE.PlaneGeometry(1.9, 0.75);
  const windshield = new THREE.Mesh(windshieldGeom, glassMat);
  windshield.rotation.y = Math.PI / 2;
  windshield.position.set(0.26, 1.85, 0);
  cabGroup.add(windshield);

  // Door Running Boards (Steps into cab)
  const stepGeom = new THREE.BoxGeometry(1.2, 0.1, 0.35);
  const leftStep = new THREE.Mesh(stepGeom, darkIronMat);
  leftStep.position.set(-0.4, 0.1, 1.25);
  const rightStep = leftStep.clone();
  rightStep.position.set(-0.4, 0.1, -1.25);
  cabGroup.add(leftStep, rightStep);

  truckGroup.add(cabGroup);

  // ==========================================
  // 4. FLATBED CARGO BAY (TIMBER DECK & RAILS)
  // ==========================================
  const bedGroup = new THREE.Group();
  bedGroup.position.set(-1.8, 1.15, 0);

  // Timber Flatbed Deck
  const deckGeom = new THREE.BoxGeometry(5.8, 0.22, 2.65);
  const deck = new THREE.Mesh(deckGeom, woodBedMat);
  deck.position.set(0, 0.11, 0);
  deck.receiveShadow = true;
  bedGroup.add(deck);

  // Front Headboard (Shield behind cabin)
  const headboardGeom = new THREE.BoxGeometry(0.18, 1.4, 2.65);
  const headboard = new THREE.Mesh(headboardGeom, woodStakeMat);
  headboard.position.set(2.82, 0.7, 0);
  headboard.castShadow = true;
  bedGroup.add(headboard);

  // Side Wooden Stake Rails
  const sideRailGeom = new THREE.BoxGeometry(5.6, 0.65, 0.12);
  const leftRail = new THREE.Mesh(sideRailGeom, woodStakeMat);
  leftRail.position.set(0, 0.45, 1.28);
  const rightRail = leftRail.clone();
  rightRail.position.set(0, 0.45, -1.28);
  bedGroup.add(leftRail, rightRail);

  // Wooden Vertical Stakes along side rails
  for (let st = -2.5; st <= 2.5; st += 1.25) {
    const stakeGeom = new THREE.BoxGeometry(0.14, 0.95, 0.14);
    const leftStake = new THREE.Mesh(stakeGeom, darkIronMat);
    leftStake.position.set(st, 0.5, 1.35);
    const rightStake = leftStake.clone();
    rightStake.position.set(st, 0.5, -1.35);
    bedGroup.add(leftStake, rightStake);
  }

  // ==========================================
  // 5. HINGED TAILGATE RAMP (OPENS FOR UNLOADING)
  // ==========================================
  const tailgatePivot = new THREE.Group();
  tailgatePivot.position.set(-2.9, 0.15, 0); // Bottom rear hinge point

  // Tailgate Wooden Plank Panel
  const tailgatePanelGeom = new THREE.BoxGeometry(0.15, 0.85, 2.6);
  const tailgatePanel = new THREE.Mesh(tailgatePanelGeom, woodStakeMat);
  tailgatePanel.position.set(0, 0.42, 0); // Center relative to hinge
  tailgatePanel.castShadow = true;
  tailgatePivot.add(tailgatePanel);

  // Iron Reinforcement Straps & Latches
  const strapGeom = new THREE.BoxGeometry(0.18, 0.8, 0.12);
  const leftStrap = new THREE.Mesh(strapGeom, darkIronMat);
  leftStrap.position.set(-0.02, 0.42, 0.9);
  const rightStrap = leftStrap.clone();
  rightStrap.position.set(-0.02, 0.42, -0.9);
  tailgatePivot.add(leftStrap, rightStrap);

  bedGroup.add(tailgatePivot);
  truckGroup.add(bedGroup);

  // Store references in userData for animation
  truckGroup.userData = {
    wheels,
    tailgate: tailgatePivot,
    exhaustTip: new THREE.Vector3(-0.7, 2.7, 1.15),
    cab: cabGroup,
    bed: bedGroup,
  };

  return truckGroup;
}
