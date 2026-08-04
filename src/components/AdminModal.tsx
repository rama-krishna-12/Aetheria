import React, { useState, useEffect } from 'react';
import { useCatalog } from '../context/CatalogContext';
import { Product, ProductCategory, ComplianceCert, WholesaleTier } from '../types';
import {
  X,
  Plus,
  Trash2,
  Save,
  Image,
  FileText,
  DollarSign,
  Boxes,
  ShieldCheck,
  Layers,
  Globe2,
} from 'lucide-react';

const ALL_CERTS: ComplianceCert[] = [
  'ISO 9001:2026',
  'CE Mark',
  'RoHS Compliant',
  'UL Listed',
  'IP68 Certified',
  'ATEX Zone 1',
  'FDA Grade',
  'ISO 14001',
  'UN 38.3 Transport',
];

export const AdminModal: React.FC = () => {
  const {
    editingProduct,
    setEditingProduct,
    isAddModalOpen,
    setIsAddModalOpen,
    addProduct,
    updateProduct,
    categories,
  } = useCatalog();

  const isOpen = Boolean(editingProduct) || isAddModalOpen;
  const isEditing = Boolean(editingProduct);

  // Form State
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Precision Robotics');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [detailedOverview, setDetailedOverview] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [moq, setMoq] = useState(1);
  const [basePriceUSD, setBasePriceUSD] = useState(1000);
  const [hsCode, setHsCode] = useState('8479.50.0000');
  const [dimensions, setDimensions] = useState('500 x 300 x 200 mm');
  const [weightKg, setWeightKg] = useState(10);
  const [originCountry, setOriginCountry] = useState('Germany');
  const [leadTimeWeeks, setLeadTimeWeeks] = useState('2 Weeks');
  const [inStock, setInStock] = useState(true);

  // Tiers & Specs
  const [tiers, setTiers] = useState<WholesaleTier[]>([]);
  const [specs, setSpecs] = useState<Array<{ key: string; value: string }>>([]);
  const [certifications, setCertifications] = useState<ComplianceCert[]>([]);

  // Image Presets
  const IMAGE_PRESETS = [
    { label: 'Robotic Arm', url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80' },
    { label: 'Automation Line', url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80' },
    { label: 'Fluid Control Valve', url: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80' },
    { label: 'Energy Circuit', url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80' },
    { label: 'Advanced Alloy', url: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80' },
    { label: 'Gear Assembly', url: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80' },
  ];

  // Populate form when editingProduct changes
  useEffect(() => {
    if (editingProduct) {
      setName(editingProduct.name);
      setSku(editingProduct.sku);
      setCategory(editingProduct.category);
      setTagline(editingProduct.tagline);
      setDescription(editingProduct.description || editingProduct.tagline);
      setDetailedOverview(editingProduct.detailedOverview || '');
      setImageUrl(editingProduct.imageUrl);
      setGalleryImages(editingProduct.galleryImages || []);
      setMoq(editingProduct.moq);
      setBasePriceUSD(editingProduct.basePriceUSD);
      setHsCode(editingProduct.hsCode);
      setDimensions(editingProduct.dimensions);
      setWeightKg(editingProduct.weightKg);
      setOriginCountry(editingProduct.originCountry);
      setLeadTimeWeeks(editingProduct.leadTimeWeeks);
      setInStock(editingProduct.inStock);
      setTiers(editingProduct.wholesaleTiers || []);
      setCertifications(editingProduct.certifications || []);

      const specArray = Object.entries(editingProduct.specifications || {}).map(
        ([k, v]) => ({ key: k, value: v })
      );
      setSpecs(specArray);
    } else if (isAddModalOpen) {
      // Reset form for New Product
      setName('');
      setSku(`AETH-CUSTOM-${Math.floor(1000 + Math.random() * 9000)}`);
      setCategory('Precision Robotics');
      setTagline('High performance industrial engineering component.');
      setDescription('Certified B2B wholesale engineering product.');
      setDetailedOverview('Full engineering overview and technical documentation.');
      setImageUrl(
        'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80'
      );
      setGalleryImages([]);
      setMoq(5);
      setBasePriceUSD(2500);
      setHsCode('8479.89.9890');
      setDimensions('400 x 300 x 200 mm');
      setWeightKg(15);
      setOriginCountry('Germany');
      setLeadTimeWeeks('2-3 Weeks');
      setInStock(true);
      setTiers([
        { minQty: 5, maxQty: 15, pricePerUnitUSD: 2500, leadTimeDays: 14 },
        { minQty: 16, pricePerUnitUSD: 2100, leadTimeDays: 21 },
      ]);
      setSpecs([
        { key: 'Operating Voltage', value: '24V - 48V DC' },
        { key: 'Material', value: 'Anodized Aircraft Aluminum' },
      ]);
      setCertifications(['ISO 9001:2026', 'CE Mark', 'RoHS Compliant']);
    }
  }, [editingProduct, isAddModalOpen]);

  // Handle Local Image Upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'main' | 'gallery') => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (target === 'main') {
        setImageUrl(dataUrl);
      } else {
        setGalleryImages((prev) => [...prev, dataUrl]);
      }
    };
    reader.readAsDataURL(file);
  };

  if (!isOpen) return null;

  const handleClose = () => {
    setEditingProduct(null);
    setIsAddModalOpen(false);
  };

  const handleAddTier = () => {
    setTiers((prev) => [
      ...prev,
      { minQty: 10, pricePerUnitUSD: Math.round(basePriceUSD * 0.85), leadTimeDays: 14 },
    ]);
  };

  const handleRemoveTier = (idx: number) => {
    setTiers((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleTierChange = (
    idx: number,
    field: keyof WholesaleTier,
    val: any
  ) => {
    setTiers((prev) =>
      prev.map((t, i) => (i === idx ? { ...t, [field]: val } : t))
    );
  };

  const handleAddSpec = () => {
    setSpecs((prev) => [...prev, { key: '', value: '' }]);
  };

  const handleRemoveSpec = (idx: number) => {
    setSpecs((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSpecChange = (idx: number, field: 'key' | 'value', val: string) => {
    setSpecs((prev) =>
      prev.map((s, i) => (i === idx ? { ...s, [field]: val } : s))
    );
  };

  const handleCertToggle = (cert: ComplianceCert) => {
    if (certifications.includes(cert)) {
      setCertifications((prev) => prev.filter((c) => c !== cert));
    } else {
      setCertifications((prev) => [...prev, cert]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const specMap: Record<string, string> = {};
    specs.forEach((s) => {
      if (s.key.trim()) {
        specMap[s.key.trim()] = s.value.trim();
      }
    });

    const productPayload = {
      name,
      sku,
      category,
      tagline,
      description,
      detailedOverview,
      imageUrl,
      galleryImages,
      moq: Number(moq),
      basePriceUSD: Number(basePriceUSD),
      wholesaleTiers: tiers,
      specifications: specMap,
      certifications,
      hsCode,
      dimensions,
      weightKg: Number(weightKg),
      originCountry,
      leadTimeWeeks,
      inStock,
    };

    if (isEditing && editingProduct) {
      updateProduct({
        ...productPayload,
        id: editingProduct.id,
      });
    } else {
      addProduct(productPayload);
    }
    handleClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl my-8 text-slate-100">
        
        {/* Modal Header */}
        <div className="sticky top-0 bg-slate-900/95 backdrop-blur border-b border-slate-800 p-6 flex items-center justify-between z-20">
          <div>
            <span className="text-[10px] uppercase font-mono font-bold bg-amber-500/10 text-amber-400 px-2.5 py-0.5 rounded border border-amber-500/30">
              CMS Admin Portal
            </span>
            <h2 className="text-xl font-black text-white mt-1">
              {isEditing ? `Edit: ${editingProduct?.name}` : 'Add New Product to Catalog'}
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="text-slate-400 hover:text-white bg-slate-800 p-2 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          
          {/* Section 1: Basic Information & Image Studio */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
              <FileText className="w-4 h-4" /> 1. Product Identification & Media
            </h3>

            {/* Main Product Image Studio */}
            <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 space-y-3">
              <label className="block text-slate-200 font-bold text-xs flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Image className="w-4 h-4 text-cyan-400" />
                  Primary Product Image (Website & Catalog) *
                </span>
                <span className="text-[10px] text-slate-400 font-mono">Real-time sync to Supabase</span>
              </label>

              <div className="flex flex-col sm:flex-row gap-4 items-start">
                {/* Live Image Preview Thumbnail */}
                <div className="w-28 h-28 rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden relative shrink-0 group">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt="Product Preview"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-600 text-[10px]">
                      <Image className="w-6 h-6 mb-1" />
                      No Image
                    </div>
                  )}
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-[10px] font-bold text-cyan-300">
                    Live Preview
                  </div>
                </div>

                {/* URL Input + Upload File + Presets */}
                <div className="flex-1 space-y-2.5 w-full text-xs">
                  <div>
                    <label className="block text-[11px] text-slate-400 font-semibold mb-1">
                      Image URL (HTTP/HTTPS or Data URL)
                    </label>
                    <input
                      type="url"
                      required
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="https://images.unsplash.com/photo-..."
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-cyan-500 outline-none text-xs"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {/* Local File Upload Button */}
                    <label className="bg-slate-800 hover:bg-slate-700 text-cyan-300 px-3 py-1.5 rounded-xl border border-slate-700 font-semibold cursor-pointer text-[11px] flex items-center gap-1.5 transition-all">
                      <Image className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Upload Local Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFileUpload(e, 'main')}
                      />
                    </label>

                    <span className="text-slate-500 text-[11px]">or pick high-res preset:</span>

                    {/* Stock Presets */}
                    <div className="flex flex-wrap gap-1.5">
                      {IMAGE_PRESETS.map((p, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setImageUrl(p.url)}
                          className={`px-2 py-1 rounded-lg text-[10px] font-semibold border transition-all ${
                            imageUrl === p.url
                              ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50'
                              : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
                          }`}
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Gallery Images Section */}
              <div className="pt-3 border-t border-slate-800/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-300">
                    Additional Gallery Images ({galleryImages.length})
                  </span>
                  <label className="text-[10px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-1 rounded-lg border border-slate-700 font-semibold cursor-pointer flex items-center gap-1">
                    <Plus className="w-3 h-3 text-cyan-400" />
                    <span>Add Gallery Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e, 'gallery')}
                    />
                  </label>
                </div>

                {galleryImages.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {galleryImages.map((gUrl, idx) => (
                      <div key={idx} className="relative w-16 h-12 rounded-xl overflow-hidden border border-slate-800 group">
                        <img src={gUrl} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => setGalleryImages((prev) => prev.filter((_, i) => i !== idx))}
                          className="absolute inset-0 bg-rose-950/80 text-rose-300 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-xs"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Standard Text Identification Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aetheria ArcDrive 6-Axis Robot"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-cyan-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">SKU Code *</label>
                <input
                  type="text"
                  required
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-cyan-500 outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Product Category (Website Navigation Tab) *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ProductCategory)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-cyan-500 outline-none font-semibold cursor-pointer"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Short Tagline / Subtitle *
                </label>
                <input
                  type="text"
                  required
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="e.g. Sub-micron precision servo drive for industrial robotics."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-cyan-500 outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-slate-300 font-semibold mb-1">
                  Detailed Product Overview & Technical Specs
                </label>
                <textarea
                  rows={3}
                  value={detailedOverview}
                  onChange={(e) => setDetailedOverview(e.target.value)}
                  placeholder="Comprehensive technical overview displayed on the product detail page..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-cyan-500 outline-none text-xs leading-relaxed"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Pricing & Wholesale Tiers */}
          <div className="space-y-4 pt-2">
            <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
              <DollarSign className="w-4 h-4" /> 2. Minimum Order & Wholesale Tiers
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Base Unit Price (USD) *
                </label>
                <input
                  type="number"
                  min={1}
                  required
                  value={basePriceUSD}
                  onChange={(e) => setBasePriceUSD(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-cyan-500 outline-none font-mono font-bold"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Minimum Order Quantity (MOQ) *
                </label>
                <input
                  type="number"
                  min={1}
                  required
                  value={moq}
                  onChange={(e) => setMoq(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-cyan-500 outline-none font-bold"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Inventory Status
                </label>
                <label className="flex items-center gap-2 mt-2 cursor-pointer text-slate-200">
                  <input
                    type="checkbox"
                    checked={inStock}
                    onChange={(e) => setInStock(e.target.checked)}
                    className="rounded text-cyan-500 w-4 h-4"
                  />
                  <span>In Stock (Factory Direct)</span>
                </label>
              </div>
            </div>

            {/* Wholesale Tiers List */}
            <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300">
                  Tier Volume Discounts
                </span>
                <button
                  type="button"
                  onClick={handleAddTier}
                  className="bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 border border-cyan-500/30"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Tier
                </button>
              </div>

              {tiers.map((tier, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs">
                  <input
                    type="number"
                    placeholder="Min Qty"
                    value={tier.minQty}
                    onChange={(e) =>
                      handleTierChange(idx, 'minQty', Number(e.target.value))
                    }
                    className="w-20 bg-slate-900 border border-slate-800 rounded-lg px-2 py-1.5 text-white"
                  />
                  <span className="text-slate-500">-</span>
                  <input
                    type="number"
                    placeholder="Max Qty (Optional)"
                    value={tier.maxQty || ''}
                    onChange={(e) =>
                      handleTierChange(
                        idx,
                        'maxQty',
                        e.target.value ? Number(e.target.value) : undefined
                      )
                    }
                    className="w-24 bg-slate-900 border border-slate-800 rounded-lg px-2 py-1.5 text-white"
                  />
                  <input
                    type="number"
                    placeholder="Price USD"
                    value={tier.pricePerUnitUSD}
                    onChange={(e) =>
                      handleTierChange(idx, 'pricePerUnitUSD', Number(e.target.value))
                    }
                    className="w-28 bg-slate-900 border border-slate-800 rounded-lg px-2 py-1.5 text-white font-mono"
                  />
                  <input
                    type="number"
                    placeholder="Days"
                    value={tier.leadTimeDays}
                    onChange={(e) =>
                      handleTierChange(idx, 'leadTimeDays', Number(e.target.value))
                    }
                    className="w-20 bg-slate-900 border border-slate-800 rounded-lg px-2 py-1.5 text-white"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveTier(idx)}
                    className="text-rose-500 hover:text-rose-400 p-1.5"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Technical Specs & Certifications */}
          <div className="space-y-4 pt-2">
            <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
              <ShieldCheck className="w-4 h-4" /> 3. Technical Specs & Compliance
            </h3>

            {/* Certifications Checkboxes */}
            <div>
              <label className="block text-slate-300 font-semibold text-xs mb-2">
                Compliance Certifications
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                {ALL_CERTS.map((cert) => {
                  const isChecked = certifications.includes(cert);
                  return (
                    <button
                      key={cert}
                      type="button"
                      onClick={() => handleCertToggle(cert)}
                      className={`p-2 rounded-xl border text-left font-semibold transition-all ${
                        isChecked
                          ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50'
                          : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {cert}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Technical Key-Value Parameters */}
            <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300">
                  Datasheet Specification Parameters
                </span>
                <button
                  type="button"
                  onClick={handleAddSpec}
                  className="bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 border border-cyan-500/30"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Parameter
                </button>
              </div>

              {specs.map((spec, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs">
                  <input
                    type="text"
                    placeholder="Param Name (e.g. Voltage)"
                    value={spec.key}
                    onChange={(e) => handleSpecChange(idx, 'key', e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white"
                  />
                  <input
                    type="text"
                    placeholder="Value (e.g. 380V 3-Phase)"
                    value={spec.value}
                    onChange={(e) => handleSpecChange(idx, 'value', e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveSpec(idx)}
                    className="text-rose-500 hover:text-rose-400 p-1.5"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Section 4: Export Logistics */}
          <div className="space-y-4 pt-2">
            <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
              <Globe2 className="w-4 h-4" /> 4. Export & Customs
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  HS Export Code
                </label>
                <input
                  type="text"
                  value={hsCode}
                  onChange={(e) => setHsCode(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Origin Country
                </label>
                <input
                  type="text"
                  value={originCountry}
                  onChange={(e) => setOriginCountry(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Lead Time Text
                </label>
                <input
                  type="text"
                  value={leadTimeWeeks}
                  onChange={(e) => setLeadTimeWeeks(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-white"
                />
              </div>
            </div>
          </div>

          {/* Modal Actions */}
          <div className="sticky bottom-0 bg-slate-900 border-t border-slate-800 pt-4 flex items-center justify-end gap-3 z-20">
            <button
              type="button"
              onClick={handleClose}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2.5 rounded-xl text-xs font-semibold"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20"
            >
              <Save className="w-4 h-4" />
              <span>{isEditing ? 'Save Product Changes' : 'Add Product to Catalog'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
